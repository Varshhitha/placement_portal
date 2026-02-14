# College Placement Portal

A full-stack web application for students to apply for placement drives, upload resumes, view job postings, and receive recruiter notifications. Includes role-based login (Student & Admin) and an interactive dashboard.

## Features

### Authentication
- Login with email and password
- Demo credentials stored in JSON (see below)
- Session persisted via localStorage
- Logout and role-based redirect (Student → Dashboard, Admin → Admin Panel)

### Student Dashboard
- Welcome message and profile summary
- **Profile** – Edit name, branch, year, CGPA, phone
- **Resume** – Upload/update PDF or DOC resume (max 5MB)
- **Jobs** – Browse and filter jobs, apply with one click
- **Applications** – Track status (Applied / Shortlisted / Rejected / Selected)
- **Notifications** – Recruiter and system notifications
- **Events** – Upcoming placement events and deadlines
- Sidebar navigation and notification bell with unread count

### Admin / Placement Officer
- Post new job openings (company, title, description, location, package, deadline)
- View all student applications and update status
- Send notifications to specific students
- Add upcoming placement events

### UI
- Modern responsive layout (Tailwind CSS)
- Dark theme with primary blue accents
- Sidebar navigation, cards for jobs, notification panel
- Mobile-friendly structure

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Tailwind CSS
- **Backend:** Node.js, Express
- **Storage:** JSON files (no database required)

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── api/            # API client
│   │   ├── components/     # Shared & role-specific components
│   │   ├── context/        # Auth context
│   │   └── pages/         # Login, StudentDashboard, AdminDashboard
│   ├── index.html
│   └── package.json
├── server/                 # Express backend
│   ├── data/              # users.json, jobs.json, applications.json, notifications.json, events.json
│   ├── routes/            # auth, jobs, applications, notifications, users, events, resume
│   ├── middleware/        # auth middleware
│   ├── utils/             # db read/write JSON
│   └── index.js
└── README.md
```

## How to Run

### Prerequisites
- Node.js 18+

### 1. Backend

```bash
cd server
npm install
npm start
```

Server runs at **http://localhost:5000**.

### 2. Frontend

In a new terminal:

```bash
cd client
npm install
npm run dev
```

App runs at **http://localhost:3000**. The Vite dev server proxies `/api` and `/uploads` to the backend.

### 3. Open the app

- Go to **http://localhost:3000**
- Use the login page with the demo credentials below

## Demo Credentials

| Role   | Email               | Password   |
|--------|---------------------|------------|
| Student| student@college.edu | student123 |
| Admin  | admin@college.edu   | admin123   |
| Student| priya@college.edu   | priya123   |

## API Overview

- `POST /api/auth/login` – Login (email, password)
- `GET /api/jobs` – List jobs (optional query: search, location)
- `GET /api/jobs/:id` – Job details
- `POST /api/jobs` – Create job (Admin)
- `GET /api/applications` – List applications (student: own; admin: all)
- `POST /api/applications` – Apply to job (Student)
- `PATCH /api/applications/:id/status` – Update status (Admin)
- `GET /api/notifications` – List notifications
- `PATCH /api/notifications/:id/read` – Mark read
- `POST /api/notifications` – Send notification (Admin)
- `GET /api/users/me` – Current user
- `PUT /api/users/me` – Update profile
- `GET /api/events` – List events
- `POST /api/events` – Create event (Admin)
- `GET /api/resume/me` – Get resume URL
- `POST /api/resume/upload` – Upload resume (multipart)

Protected routes use header: `Authorization: Bearer <token>`.

## Sample Data

The repo includes sample data in `server/data/`:
- **users.json** – 2 students, 1 admin
- **jobs.json** – 5 job postings
- **applications.json** – Sample applications for the first student
- **notifications.json** – Sample notifications
- **events.json** – Sample placement events

You can edit these JSON files to add more users, jobs, or events; the server reads/writes them on each request.
