# Campus Event Website

A web app for finding and managing campus events at UWC. Students can browse and RSVP to events, organisers can create and manage their own events, and admins approve events before they go live.

## Screenshots

**Landing page:** visitors see a welcome page before signing in.

![Landing page](docs/screenshots/landing.png)

**Events page:** logged-in users can browse, search and RSVP to upcoming events.

![Events page](docs/screenshots/events.png)

## Features

- Welcome landing page for visitors, with links to sign up or log in
- Sign up and log in with role-based access (student, staff, organiser, admin)
- Browse upcoming events on the home page, with search and a calendar view
- Event detail pages with RSVP and feedback
- Organiser dashboard for creating and editing events, including image uploads
- Admin panel for reviewing and approving submitted events

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router
- **Backend (optional):** Python, FastAPI, SQLAlchemy, SQLite, bcrypt password hashing
- **Deployment:** Vercel

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

The deployed version stores accounts and events in the browser's local storage, so it runs without a server. This is for demo purposes only and is not secure enough for real user data.

### Optional: FastAPI backend

The `backend/` folder has a FastAPI service with `/signup` and `/login` endpoints that hash passwords and store users in SQLite. See [backend/README.md](backend/README.md) for setup. Set a real `SECRET_KEY` environment variable before running it anywhere other than your own machine.

## Project structure

```
src/
  components/   Reusable UI pieces (navbar, event card, forms, calendar, search)
  contexts/     Authentication state
  pages/        Home, event details, dashboard, admin panel
  data/         Sample event data
backend/        Optional FastAPI auth service
```
