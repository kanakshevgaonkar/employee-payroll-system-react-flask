# 💼 Employee Payroll & Management System

A full-stack Employee Payroll & Management System built with **React**, **Flask**, and **SQLite**. The application enables organizations to manage employees, calculate payroll, and provide secure role-based access for administrators and employees through a modern web interface.
---

## 📸 Screenshots

Screenshots will be added in a future update.

## 🚀 Features

### 👨‍💼 Admin

- Secure Login
- Dashboard Overview
- Add Employees
- Edit Employee Details
- Delete Employees
- Search Employees
- Filter by Department
- Calculate Payroll
- View Payroll Reports

### 👤 Employee

- Secure Login
- Dashboard
- View Personal Profile
- View Personal Payroll
- Role-Based Access Control

---

## 🛠 Tech Stack

### Frontend

- React
- Vite
- CSS
- React Icons

### Backend

- Flask
- Flask SQLAlchemy
- Flask CORS

### Database

- SQLite

### Tools

- Git
- GitHub
- VS Code

---

## 📂 Project Structure

```
employee-payroll-system
│
├── backend
│   ├── models
│   ├── routes
│   ├── services
│   ├── instance
│   ├── app.py
│   └── requirements.txt
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── assets
│   │   └── App.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/kanakshevgaonkar/employee-payroll-system-react-flask.git
```

```
cd employee-payroll-system-react-flask
```

---

## Backend Setup

```
cd backend
```

Create Virtual Environment

```
python -m venv venv
```

Activate

### macOS/Linux

```
source venv/bin/activate
```

### Windows

```
venv\Scripts\activate
```

Install dependencies

```
pip install -r requirements.txt
```

Run Flask

```
python app.py
```

Backend runs on

```
http://127.0.0.1:5000
```

---

## Frontend Setup

Open another terminal

```
cd frontend
```

Install packages

```
npm install
```

Run React

```
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🔑 Login Credentials

## Admin

Username

```
admin
```

Password: Configured locally for security.

## Employee

Username

```
kanak
```

Password

```
********
```

> Passwords are intentionally hidden. Configure your own credentials locally.

---

# 📊 Modules

- Authentication
- Dashboard
- Employee Management
- Payroll Management
- Reports
- Profile
- Role-Based Authorization

---

# 🔄 Payroll Calculation

```
Basic Salary = Employee Salary

HRA = 20% of Basic Salary

DA = 10% of Basic Salary

Tax = 5% of Basic Salary

Net Salary = Basic Salary + HRA + DA − Tax
```

---

# 📌 REST API

| Method | Endpoint | Description |
|----------|----------|-------------|
| GET | /employees | Get all employees |
| POST | /employees | Add employee |
| PUT | /employees/:id | Update employee |
| DELETE | /employees/:id | Delete employee |
| POST | /login | Login |
| GET | /payroll/:id | Get payroll |

---

# 🌟 Future Improvements

- Attendance Management
- Leave Management
- PDF Payslip Download
- Email Payslips
- Password Encryption
- JWT Authentication
- Charts & Analytics
- Dark Mode
- Export Reports to Excel

---

# 📚 What I Learned

- Building REST APIs with Flask
- React Component Architecture
- SQLAlchemy ORM
- CRUD Operations
- Authentication
- Role-Based Access Control
- Git & GitHub Workflow
- Full-Stack Application Development

---

# 👨‍💻 Author

**Kanak Shevgaonkar**

B.Tech – Data Science (IBM)

GitHub

https://github.com/kanakshevgaonkar

---
