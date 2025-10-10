FastAPI backend for CampusEventWebsite (auth demo)

Setup

1. Create a Python virtual environment (recommended):

   python -m venv .venv
   .\.venv\Scripts\activate

2. Install dependencies:

   pip install -r requirements.txt

Run

Start the server:

   uvicorn backend.app:app --reload --port 8000

API

- POST /signup
  - body: { firstName, lastName, email, password, role }
  - returns 201 with { id, email }

- POST /login
  - body: { email, password }
  - returns 200 with { email, firstName, lastName, role }

CORS

The app allows CORS from http://localhost:5173 and http://localhost:5174 by default; adjust `allow_origins` in `app.py` as needed.
