# Campus Event Website

This is a website for campus events. You can create accounts, make events, and admins can approve them.

## How to Run This Project

### Step 1: Get the Files
- Download the zip file
- Unzip it to a folder on your computer

### Step 2: Install Stuff
- Open a terminal (Command Prompt on Windows, Terminal on Mac)
- Go to the folder where you unzipped: `cd path/to/folder`
- Type: `npm install`
- Wait for it to finish

### Step 3: Start the Website
- In the same terminal, type: `npm run dev`
- Wait for it to say "ready"
- Open your browser and go to: http://localhost:5173

That's it! The website is running.

## What You Can Do

### Make an Account
1. Go to the website
2. Click "Create Account"
3. Fill in your info (use @uwc.ac.za email)
4. Pick your role (student, staff, organizer, or admin)

### Login
1. Click "Login"
2. Use your email and password
3. For admin, use email with "admin" in it

### Create Events
1. Login first
2. Go to Dashboard
3. Click "Create New Event"
4. Fill in details
5. Upload a PNG picture
6. Click Create

### Admin Stuff
1. Login as admin
2. Go to Admin Panel
3. See all events
4. Click checkmark to approve
5. Approved events show on home page

### Look at Events
1. Go to home page
2. See all events
3. Click "View Details" to see more
4. Click RSVP if you want to go

## Adding a Real Backend (Optional)

Right now, everything saves in your browser. For a real website, you need a backend.

### Easy Way
1. Go to backend folder
2. Install Python
3. Run: `pip install -r requirements.txt`
4. Run the server
5. Change the code to use the server instead of browser storage

### Hard Way
- Learn about databases (like MongoDB)
- Learn about servers (like Node.js or Python)
- Store pictures on cloud (like AWS)
- Change all the save/load code

## Files You Might Change

- src/pages/Home.jsx - Home page
- src/pages/Dashboard.jsx - Your events page
- src/pages/AdminPanel.jsx - Admin page
- src/components/ - Small parts of the website

## If Something Breaks

- Check the terminal for errors
- Make sure you did `npm install`
- Try closing and reopening terminal
- Ask for help

## Tech Stuff (Don't Worry)

- Made with React and TypeScript
- Uses Tailwind for looks
- Vite for fast loading
- Saves data in browser for now
