# 🔐 Full-Stack Auth App — React + Node.js + MongoDB

A complete login & registration system with JWT authentication, protected routes, and a user management dashboard.

---

## 📁 Project Structure

```
auth-app/
├── backend/                  # Node.js + Express + MongoDB API
│   ├── controllers/
│   │   └── auth.controller.js      # Register & Login logic
│   ├── middleware/
│   │   └── auth.middleware.js      # JWT protect middleware
│   ├── models/
│   │   └── User.model.js           # Mongoose User schema
│   ├── routes/
│   │   └── auth.routes.js          # API routes + validators
│   ├── .env                        # Environment variables
│   ├── server.js                   # Entry point
│   └── package.json
│
└── frontend/                 # React.js + Tailwind CSS
    ├── src/
    │   ├── context/
    │   │   └── AuthContext.js      # Global auth state (React Context)
    │   ├── components/
    │   │   └── ProtectedRoute.js   # Route guard component
    │   ├── pages/
    │   │   ├── LoginPage.js        # Sign in form
    │   │   ├── RegisterPage.js     # Registration form
    │   │   └── DashboardPage.js    # Protected user table page
    │   ├── utils/
    │   │   └── api.js              # Axios instance + interceptors
    │   ├── App.js                  # Router setup
    │   ├── index.js
    │   └── index.css               # Tailwind + custom styles
    ├── .env
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm or yarn

---

### 1. Backend Setup

```bash
cd auth-app/backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and set your MONGODB_URI and JWT_SECRET
```

**`.env` file:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/authapp
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
```

```bash
# Start development server (with auto-reload)
npm run dev

# Or start production server
npm start
```

Server runs at: `http://localhost:5000`

---

### 2. Frontend Setup

```bash
cd auth-app/frontend

# Install dependencies
npm install

# Configure environment
# .env is already set to http://localhost:5000/api
```

```bash
# Start development server
npm start
```

App runs at: `http://localhost:3000`

---

## 🌐 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes (JWT) |
| GET | `/api/health` | Server health check | No |

### Register Request Body
```json
{
  "name": "John Doe",
  "dateOfBirth": "1995-06-15",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login Request Body
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Success Response (Register / Login)
```json
{
  "success": true,
  "message": "Login successful! Welcome back.",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "dateOfBirth": "1995-06-15T00:00:00.000Z",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## ⚙️ Features

### Backend
- ✅ Express.js REST API
- ✅ MongoDB with Mongoose ODM
- ✅ User model: name, dateOfBirth, email, password
- ✅ Password hashing with bcryptjs (12 salt rounds)
- ✅ JWT token generation (7-day expiry)
- ✅ Input validation with express-validator
- ✅ CORS configured for frontend
- ✅ Global error handling

### Frontend
- ✅ React.js with React Router v6
- ✅ Tailwind CSS with custom dark theme
- ✅ Login form (email + password)
- ✅ Register form (name, DOB, email, password, confirm password)
- ✅ Password strength indicator
- ✅ Form validation (client-side)
- ✅ Auth state via React Context API
- ✅ JWT + user info saved to localStorage
- ✅ Protected `/dashboard` route
- ✅ Axios interceptors (auto-attach token, handle 401)
- ✅ User management table with pagination & search
- ✅ Responsive design

---

## 🔒 Security Notes

- Passwords are hashed with bcrypt before storage (never stored as plain text)
- JWT is signed with a secret key — change `JWT_SECRET` in production!
- Tokens are stored in localStorage (suitable for this task; consider HttpOnly cookies for production)
- Password field has `select: false` in Mongoose — never returned in queries by default
- All API inputs are validated server-side

---

## 🐛 Troubleshooting

**MongoDB connection fails:**
- Make sure MongoDB is running: `mongod` or check your Atlas connection string

**CORS errors:**
- Ensure backend `.env` PORT=5000 and frontend `.env` points to `http://localhost:5000/api`

**"Module not found" errors:**
- Run `npm install` in both `/backend` and `/frontend` directories
