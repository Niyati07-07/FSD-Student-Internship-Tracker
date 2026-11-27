# Student Internship Tracker — ABESEC Ghaziabad

A responsive **Student Internship Tracker** web application built with **Vite + React (JavaScript)** and **React Router**, featuring role-based authentication (`student` and `admin`), full CRUD via modal forms, Table and Kanban board views, deadline alerts, and Render Static Site deployment readiness.

## Live Demo
[https://fsd-student-internship-tracker.onrender.com](https://fsd-student-internship-tracker.onrender.com)

## Login Credentials
| Role    | Username (Email)   | Password    |
|---------|--------------------|-------------|
| Admin   | admin@abesec.com   | Admin@123   |
| Student | student@abesec.com | Student@123 |

Registration at /register always creates a Student account.

## Features
- **Authentication & Roles (`localStorage` Mock Auth)**
  - Swappable `authService` adapter structured for easy migration to Firebase Auth or Supabase Auth.
  - Seeded default accounts on first load:
    - **Admin**: `admin@abesec.com` / `Admin@123`
    - **Student**: `student@abesec.com` / `Student@123`
  - Registration (`/register`) always creates a `student` account with full inline validation.
  - Students manage their own internships; Admins view all students' internships (with a Student Name column) and can edit or delete any entry.
- **Internship Tracking (`/dashboard`)**
  - Summary cards for Total Applications, Interviews, Offers, and Rejections.
  - Search by company/role, filter by status, and sort by application date or deadline.
  - Toggle between **Table View** and **Kanban Board** grouped by status (`Wishlist`, `Applied`, `Interview Scheduled`, `Offer`, `Rejected`, `Accepted`).
  - Automatic highlighting for deadlines within 7 days and overdue deadlines.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Render Deployment
```bash
npm run build
```
Configured via `render.yaml` for Render Static Site hosting (`dist` publish path with `/* -> /index.html` rewrite for client-side routing).

## Credits
- Developed & Maintained By: Niyati Gupta, CSE-22
- Full Stack Development Team
- © 2026 ABESEC Ghaziabad. All Rights Reserved.
