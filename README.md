# Expenses Tracker (Full-Stack)

Production-ready full-stack expenses tracker with JWT auth, dashboard analytics, expense CRUD, reporting, and CSV export.

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express + Sequelize
- Database: MySQL
- Auth: JWT + bcrypt password hashing

## Features
- User registration/login/logout with secure password hashing.
- Protected REST APIs using JWT middleware.
- Dashboard totals for today/month/year and recent expenses.
- Category-wise pie chart on dashboard.
- Expense CRUD with category/date filters and pagination.
- Monthly and category-wise reports.
- CSV export endpoint.
- Validation and centralized error handling.

## Project Structure
```
backend/
  src/
    config/ controllers/ middleware/ models/ routes/ services/ utils/
frontend/
  src/
    api/ components/ context/ pages/ styles/
```

## Setup Instructions

### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2) MySQL
Create a database named `expenses_tracker` and update `.env` credentials.

Optional schema file is provided:
```bash
mysql -u root -p expenses_tracker < schema.sql
```

> On boot, the app auto-syncs tables and seeds default categories.

### 3) Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and backend on `http://localhost:5000`.

## API Overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/categories`
- `GET/POST /api/expenses`
- `PUT/DELETE /api/expenses/:id`
- `GET /api/dashboard`
- `GET /api/reports/monthly`
- `GET /api/reports/category`
- `GET /api/reports/export/csv`

Use `Authorization: Bearer <token>` for protected routes.
