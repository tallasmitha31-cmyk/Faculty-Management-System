# Faculty Management System (MERN)

A full-stack faculty directory and attendance application built for the Frigga Cloud Software Developer Intern assessment.

## Features
- Dashboard summary: total faculty and department counts
- Create, read, update and delete faculty records
- Search faculty by name, email or department
- Mark daily attendance (Present, Absent or Leave)
- View attendance for a selected date
- Server-side validation and clear API error responses
- MongoDB persistence through Mongoose

## Technology
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- Plain CSS

## Project structure
```text
faculty-management-mern/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
├── server/                 # Express API
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── README.md
```

## Requirements
Install:
1. Node.js LTS (includes npm)
2. MongoDB Community Server running locally, OR create a MongoDB Atlas database
3. Visual Studio Code

Check Node and npm:
```bash
node -v
npm -v
```

## Setup

### 1. Configure the backend
Open a terminal in the project root:
```bash
cd server
npm install
```
Copy `.env.example` to a new file named `.env`. Set `MONGODB_URI` to your MongoDB connection string. For a local MongoDB installation, the default is:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/faculty_management
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```
Start the backend:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 2. Start the frontend
Open a SECOND VS Code terminal, from the project root:
```bash
cd client
npm install
npm run dev
```
Open the URL printed by Vite, normally `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API status |
| GET | `/api/faculty` | List/search faculty |
| POST | `/api/faculty` | Create faculty |
| GET | `/api/faculty/:id` | Get one faculty member |
| PUT | `/api/faculty/:id` | Update faculty |
| DELETE | `/api/faculty/:id` | Delete faculty |
| GET | `/api/attendance?date=YYYY-MM-DD` | Get attendance for a date |
| PUT | `/api/attendance` | Create or update attendance |

## Test checklist
- [ ] API health endpoint responds with `ok: true`
- [ ] Add a faculty member and confirm it appears in the table
- [ ] Refresh the browser and confirm the record remains (MongoDB persistence)
- [ ] Search by name, email and department
- [ ] Edit a faculty member
- [ ] Delete a faculty member
- [ ] Mark attendance and reload the page to confirm it is saved
- [ ] Try an invalid email or missing required field and confirm a validation message appears

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Add Faculty
![Add_Faculty](screenshots/add-faculty.png)

### Attendance
![Attendance](screenshots/attendance.png)

## Code0 development record
The assessment asks for 3–5 genuine development activities using Code0. Fill this section with what you actually did; do not claim an activity you did not perform.

1. **Repository understanding:** Asked Code0 to explain the folder structure and data flow. Independently checked the explanation against the React components and Express routes. Outcome: __________________.
2. **API development/review:** Asked Code0 to review the faculty CRUD API and validation. Independently tested each endpoint. Outcome: __________________.
3. **Database integration:** Asked Code0 to review the Mongoose schemas and MongoDB connection. Independently confirmed records persisted after restarting/reloading. Outcome: __________________.
4. **Debugging:** Shared an actual error with Code0 and asked for likely causes. Verified the fix by repeating the failing workflow. Outcome: __________________.
5. **Testing/refactoring:** Asked Code0 to identify missing edge cases or duplicated logic. Ran the relevant tests manually. Outcome: __________________.

## Known limitations
- This assessment version has no authentication or role-based access control.
- Attendance is recorded one faculty member at a time for a selected date.
- Configure MongoDB before starting the API; the application does not use an in-memory database fallback.

## Submission reminders
Create a public GitHub repository, push this project, add genuine screenshots, and share the repository URL with the recruiter. Never commit your `.env` file or database credentials.


##  AI Development Experience – Code0

### Activity 1: Project Architecture Analysis

**Task:** Analysed the complete Faculty Management System project.

**How Code0 helped:** Code0 examined the frontend, backend, API routes, MongoDB models and project structure. It explained how React communicates with Express and how MongoDB stores faculty and attendance information.

**Independent verification:** I checked the project folders, reviewed the source files and ran the application to verify that the frontend and backend were working.

**Outcome:** Understood the project architecture, CRUD operations, attendance workflow and possible improvements.

### Activity 2: React Frontend Code Review

**Task:** Reviewed the React frontend files of the Faculty Management System.

**How Code0 helped:** Code0 explained how the React application starts, how components work, how faculty details are added and edited, how search functionality works, and how the frontend communicates with backend APIs.

**Independent verification:** I ran the application and tested the main frontend workflows, including adding, editing, deleting faculty details and managing attendance.

**Outcome:** Understood the frontend structure, component communication, API calls, error handling and possible improvements. Code0 also identified issues such as search results arriving out of order and attendance being affected by the faculty search.

### Activity 3: Backend Code Review

**Task:** Reviewed the backend files of the Faculty Management System using Code0.

**How Code0 helped:** Code0 explained how the Express server starts, how MongoDB connects through Mongoose, how API routes work, and how faculty and attendance data are stored, updated and deleted.

**Independent verification:** I had already run the backend, confirmed the MongoDB connection and tested the main application workflows, including faculty CRUD operations and attendance management.

**Outcome:** Understood the backend architecture, REST API methods, MongoDB models, validation and error handling. Code0 also identified possible improvements such as authentication, date validation, search input handling and backend testing.

