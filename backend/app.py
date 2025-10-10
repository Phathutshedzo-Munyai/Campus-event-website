from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
from typing import List, Optional
import json
import os
from sqlalchemy.orm import Session
from .database import SessionLocal, engine, get_db
from .models import User as DBUser, Event as DBEvent
from .database import Base

# Load environment variables
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

app = FastAPI(title="Campus Event Website API")

Base.metadata.create_all(bind=engine)

# Seed initial events if database is empty
def seed_events(db: Session):
    if db.query(DBEvent).count() == 0:
        initial_events = [
            {
                "title": "Cultural Festival",
                "description": "A celebration of diverse cultures on campus with performances, food stalls, and cultural exhibitions from around the world.",
                "date": "2025-10-14",
                "category": "Cultural",
                "location": "Main Hall",
                "image": "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800",
                "organizer": "Cultural Committee",
                "capacity": 500,
                "approved": True
            },
            {
                "title": "Tech Talk: AI in 2025",
                "description": "Join the Computer Science Department for an in-depth seminar on the latest developments in artificial intelligence and machine learning.",
                "date": "2025-10-20",
                "category": "Academic",
                "location": "Auditorium",
                "image": "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
                "organizer": "CS Department",
                "capacity": 200,
                "approved": True
            },
            {
                "title": "Spring Sports Day",
                "description": "Annual sports competition featuring various athletic events, team sports, and fun activities for all students.",
                "date": "2025-10-25",
                "category": "Sports",
                "location": "Sports Field",
                "image": "https://images.pexels.com/photos/262524/pexels-photo-262524.jpeg?auto=compress&cs=tinysrgb&w=800",
                "organizer": "Athletics Department",
                "capacity": 1000,
                "approved": True
            },
            {
                "title": "Startup Pitch Competition",
                "description": "Students present their innovative business ideas to a panel of industry experts and investors.",
                "date": "2025-10-18",
                "category": "Academic",
                "location": "Business Building",
                "image": "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
                "organizer": "Entrepreneurship Club",
                "capacity": 150,
                "approved": True
            },
            {
                "title": "Music Night Live",
                "description": "Experience an evening of live performances by talented student musicians and bands.",
                "date": "2025-10-22",
                "category": "Cultural",
                "location": "Student Center",
                "image": "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
                "organizer": "Music Society",
                "capacity": 300,
                "approved": True
            },
            {
                "title": "Career Fair 2025",
                "description": "Meet with top employers, explore internship opportunities, and build your professional network.",
                "date": "2025-10-28",
                "category": "Career",
                "location": "Convention Center",
                "image": "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
                "organizer": "Career Services",
                "capacity": 800,
                "approved": True
            }
        ]
        for event_data in initial_events:
            event = DBEvent(**event_data)
            db.add(event)
        db.commit()

# Seed the database
db = SessionLocal()
try:
    seed_events(db)
finally:
    db.close()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT
security = HTTPBearer()

# Models
class UserBase(BaseModel):
    firstName: str
    lastName: str
    email: str
    role: str = "student"

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int

    class Config:
        orm_mode = True

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class EventBase(BaseModel):
    title: str
    description: str
    date: str
    category: str
    location: str
    image: str
    organizer: str
    capacity: int

class EventCreate(EventBase):
    pass

class Event(EventBase):
    id: int
    approved: bool = False

    class Config:
        orm_mode = True

# Helper functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    password = password[:72]  # Truncate to 72 bytes for bcrypt
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    user = db.query(DBUser).filter(DBUser.email == email).first()
    if user is None:
        raise credentials_exception
    return {
        "id": user.id,
        "firstName": user.firstName,
        "lastName": user.lastName,
        "email": user.email,
        "role": user.role
    }

def get_current_admin(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not enough permissions")
    return current_user

# Routes
@app.post("/signup", response_model=dict)
def signup(user: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(DBUser).filter(DBUser.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = get_password_hash(user.password)
    new_user = DBUser(
        firstName=user.firstName,
        lastName=user.lastName,
        email=user.email,
        password=hashed_password,
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"id": new_user.id, "email": new_user.email}

@app.post("/login", response_model=dict)
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(DBUser).filter(DBUser.email == user.email).first()
    if not db_user or not verify_password(user.password, db_user.password):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": db_user.email}, expires_delta=access_token_expires
    )
    return {
        "email": db_user.email,
        "firstName": db_user.firstName,
        "lastName": db_user.lastName,
        "role": db_user.role,
        "access_token": access_token,
        "token_type": "bearer"
    }

@app.get("/events", response_model=List[Event])
def get_events(db: Session = Depends(get_db)):
    return db.query(DBEvent).filter(DBEvent.approved == True).all()

@app.post("/events", response_model=Event)
def create_event(event: EventCreate, current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    new_event = DBEvent(**event.dict(), approved=False)
    db.add(new_event)
    db.commit()
    db.refresh(new_event)
    return new_event

@app.put("/events/{event_id}/approve", response_model=Event)
def approve_event(event_id: int, current_user: dict = Depends(get_current_admin), db: Session = Depends(get_db)):
    event = db.query(DBEvent).filter(DBEvent.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    event.approved = True
    db.commit()
    return event

@app.delete("/events/{event_id}")
def delete_event(event_id: int, current_user: dict = Depends(get_current_admin), db: Session = Depends(get_db)):
    event = db.query(DBEvent).filter(DBEvent.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    db.delete(event)
    db.commit()
    return {"message": "Event deleted"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
