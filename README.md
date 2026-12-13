# Hostel Dashboard Management System

A modern full-stack admin dashboard for managing hostel users and payments.

## Stack
- **Backend**: Spring Boot (+ Spring Data JPA) with an H2 file-based database
- **Frontend**: React + Bootstrap (Vite) + Axios

## Features
- Add / delete hostel users
- View a responsive user table
- Track payment status (Paid / Pending)
- Dashboard summary cards (Total users, Paid, Pending, Total collected)
- Modern admin UI (navbar, sidebar, cards, tables, badges)

---

## Backend (Spring Boot)

### Run
1. Install JDK 17+ and Maven
2. From the project root:

```bash
cd backend
mvn spring-boot:run
```

The backend runs on **http://localhost:8080**.

### API Endpoints
- `GET /api/users` - list users
- `POST /api/users` - create user
- `DELETE /api/users/{id}` - delete user
- `PUT /api/users/{id}/payment-status?status=PAID|UNPAID` - update payment status

### H2 Console
- http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:file:./data/hosteldb`
- User: `sa` (no password)

---

## Frontend (React)

### Run
1. From the project root:

```bash
cd frontend
npm install
npm run dev
```

2. Open the app:

- http://localhost:5173

### Notes
- The frontend expects the backend running at **http://localhost:8080**.
- If you need to change the backend URL, update `frontend/.env`.
