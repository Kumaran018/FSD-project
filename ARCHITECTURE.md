# System Architecture - OK Education

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT SIDE                          │
│                    (React + Vite)                           │
│                   Port: 5173                                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │    Login     │  │   Register   │  │  Protected   │    │
│  │    Page      │  │     Page     │  │    Routes    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │           Auth Context (State Management)            │ │
│  │  - User State                                        │ │
│  │  - Login/Register/Logout                            │ │
│  │  - JWT Token Management                             │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐      │
│  │   Admin     │  │   Teacher    │  │   Student   │      │
│  │  Dashboard  │  │  Dashboard   │  │  Dashboard  │      │
│  └─────────────┘  └──────────────┘  └─────────────┘      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP Requests (Axios)
                            │ Authorization: Bearer <JWT>
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        SERVER SIDE                          │
│                   (Node.js + Express)                       │
│                      Port: 5000                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │                   Middleware Layer                    │ │
│  │  - CORS                                              │ │
│  │  - JSON Parser                                       │ │
│  │  - Auth Middleware (JWT Verification)               │ │
│  │  - Role Middleware (Authorization)                  │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐      │
│  │    Auth     │  │     User     │  │   Course    │      │
│  │   Routes    │  │    Routes    │  │   Routes    │      │
│  │             │  │              │  │             │      │
│  │ - Register  │  │ - Get Users  │  │ - Get All   │      │
│  │ - Login     │  │ - Update     │  │ - Create    │      │
│  │ - Get Me    │  │   Role       │  │ - Delete    │      │
│  └─────────────┘  └──────────────┘  └─────────────┘      │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │                   Models Layer                        │ │
│  │  ┌──────────────┐         ┌──────────────┐          │ │
│  │  │  User Model  │         │ Course Model │          │ │
│  │  │              │         │              │          │ │
│  │  │ - name       │         │ - title      │          │ │
│  │  │ - email      │         │ - description│          │ │
│  │  │ - password   │         │ - teacher    │          │ │
│  │  │ - role       │         │              │          │ │
│  │  └──────────────┘         └──────────────┘          │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Mongoose ODM
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       DATABASE                              │
│                   MongoDB Database                          │
│                  Port: 27017 (default)                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────┐         ┌──────────────────┐        │
│  │  users Collection│         │ courses Collection│        │
│  │                  │         │                  │        │
│  │  {               │         │  {               │        │
│  │    _id,          │         │    _id,          │        │
│  │    name,         │         │    title,        │        │
│  │    email,        │         │    description,  │        │
│  │    password,     │         │    teacher: ref, │        │
│  │    role,         │         │    createdAt,    │        │
│  │    createdAt,    │         │    updatedAt     │        │
│  │    updatedAt     │         │  }               │        │
│  │  }               │         │                  │        │
│  └──────────────────┘         └──────────────────┘        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Request Flow

### 1. User Registration Flow
```
User fills form → Frontend validates → POST /api/auth/register
                                              ↓
                                    Password hashed (bcryptjs)
                                              ↓
                                    User saved to MongoDB
                                              ↓
                                    JWT token generated
                                              ↓
                                    Response with user + token
                                              ↓
                                    Token stored in localStorage
                                              ↓
                                    User redirected to dashboard
```

### 2. User Login Flow
```
User enters credentials → POST /api/auth/login
                                    ↓
                          Find user by email
                                    ↓
                          Compare password hash
                                    ↓
                          Generate JWT token
                                    ↓
                          Response with user + token
                                    ↓
                          Token stored in localStorage
                                    ↓
                          Redirect based on role
```

### 3. Protected Route Access Flow
```
User navigates to protected route
            ↓
Frontend checks if user is logged in
            ↓
If not logged in → Redirect to /login
            ↓
If logged in → Check user role
            ↓
If role matches → Show page
            ↓
If role doesn't match → Show "Access Denied"
```

### 4. API Request Flow (Protected Endpoint)
```
Frontend makes request with JWT
            ↓
Request includes: Authorization: Bearer <token>
            ↓
Backend authMiddleware verifies JWT
            ↓
If invalid → 401 Unauthorized
            ↓
If valid → Decode token, get user ID
            ↓
Fetch user from database
            ↓
Attach user to request object
            ↓
roleMiddleware checks user role
            ↓
If role not allowed → 403 Forbidden
            ↓
If role allowed → Execute route handler
            ↓
Return response to frontend
```

## 🎭 Role-Based Access Matrix

| Endpoint | Admin | Teacher | Student | Public |
|----------|-------|---------|---------|--------|
| POST /api/auth/register | ✅ | ✅ | ✅ | ✅ |
| POST /api/auth/login | ✅ | ✅ | ✅ | ✅ |
| GET /api/auth/me | ✅ | ✅ | ✅ | ❌ |
| GET /api/users | ✅ | ❌ | ❌ | ❌ |
| PUT /api/users/:id/role | ✅ | ❌ | ❌ | ❌ |
| GET /api/courses | ✅ | ✅ | ✅ | ❌ |
| POST /api/courses | ✅ | ✅ | ❌ | ❌ |
| GET /api/courses/my-courses | ✅ | ✅ | ❌ | ❌ |
| DELETE /api/courses/:id | ✅ | ✅* | ❌ | ❌ |

*Teacher can only delete their own courses

## 📊 Data Models

### User Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['admin', 'teacher', 'student']),
  createdAt: Date,
  updatedAt: Date
}
```

### Course Model
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  teacher: ObjectId (ref: 'User'),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Security Layers

```
┌─────────────────────────────────────┐
│  Layer 1: Frontend Route Protection │
│  - ProtectedRoute component         │
│  - Role-based rendering             │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  Layer 2: JWT Authentication        │
│  - Token verification               │
│  - User identification              │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  Layer 3: Role Authorization        │
│  - Role checking middleware         │
│  - Access control                   │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  Layer 4: Data Validation           │
│  - Input validation                 │
│  - Schema validation                │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  Layer 5: Database Security         │
│  - Password hashing                 │
│  - Sensitive data exclusion         │
└─────────────────────────────────────┘
```

## 🌐 Component Hierarchy

```
App.jsx
├── AuthProvider (Context)
│   └── Router
│       ├── Public Routes
│       │   ├── /login → Login.jsx
│       │   └── /register → Register.jsx
│       │
│       └── Protected Routes
│           ├── / → Home (redirects based on role)
│           ├── /admin → ProtectedRoute → AdminDashboard.jsx
│           ├── /teacher → ProtectedRoute → TeacherDashboard.jsx
│           └── /student → ProtectedRoute → StudentDashboard.jsx
```

## 📦 Technology Stack Layers

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│  React, React Router, CSS           │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│         Application Layer           │
│  Context API, Axios, Components     │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│            API Layer                │
│  Express Routes, Middleware         │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│          Business Logic             │
│  Controllers, Validation            │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│          Data Access Layer          │
│  Mongoose Models, Schemas           │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│          Database Layer             │
│  MongoDB Collections                │
└─────────────────────────────────────┘
```

---

This architecture ensures:
- ✅ Separation of concerns
- ✅ Scalability
- ✅ Security
- ✅ Maintainability
- ✅ Clear data flow
- ✅ Role-based access control
