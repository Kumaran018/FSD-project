# API Testing Guide - OK Education

This guide helps you test the backend API using tools like Postman, Thunder Client, or curl.

## Base URL
```
http://localhost:5000/api
```

## 📋 Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}
```

**Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Login User
**POST** `/auth/login`

**Body (JSON):**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Get Current User
**GET** `/auth/me`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student"
}
```

## 👨‍💼 Admin Endpoints

### 1. Get All Users
**GET** `/users`

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Response:**
```json
[
  {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "createdAt": "2024-01-19T10:00:00.000Z"
  },
  ...
]
```

### 2. Update User Role
**PUT** `/users/:userId/role`

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Body (JSON):**
```json
{
  "role": "teacher"
}
```

**Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "teacher"
}
```

## 📚 Course Endpoints

### 1. Get All Courses
**GET** `/courses`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
[
  {
    "_id": "...",
    "title": "Introduction to React",
    "description": "Learn React from scratch",
    "teacher": {
      "_id": "...",
      "name": "Teacher Name",
      "email": "teacher@example.com"
    },
    "createdAt": "2024-01-19T10:00:00.000Z"
  },
  ...
]
```

### 2. Create Course (Teacher/Admin Only)
**POST** `/courses`

**Headers:**
```
Authorization: Bearer TEACHER_JWT_TOKEN
```

**Body (JSON):**
```json
{
  "title": "Introduction to React",
  "description": "Learn React from scratch with hands-on projects"
}
```

**Response:**
```json
{
  "_id": "...",
  "title": "Introduction to React",
  "description": "Learn React from scratch with hands-on projects",
  "teacher": {
    "_id": "...",
    "name": "Teacher Name",
    "email": "teacher@example.com"
  },
  "createdAt": "2024-01-19T10:00:00.000Z"
}
```

### 3. Get My Courses (Teacher/Admin Only)
**GET** `/courses/my-courses`

**Headers:**
```
Authorization: Bearer TEACHER_JWT_TOKEN
```

**Response:**
```json
[
  {
    "_id": "...",
    "title": "Introduction to React",
    "description": "Learn React from scratch",
    "teacher": {
      "_id": "...",
      "name": "Your Name",
      "email": "your@example.com"
    },
    "createdAt": "2024-01-19T10:00:00.000Z"
  }
]
```

### 4. Delete Course (Teacher/Admin Only)
**DELETE** `/courses/:courseId`

**Headers:**
```
Authorization: Bearer TEACHER_JWT_TOKEN
```

**Response:**
```json
{
  "message": "Course removed"
}
```

## 🧪 Testing Workflow

### Step 1: Register Users
1. Register an admin user
2. Register a teacher user
3. Register a student user

### Step 2: Login and Get Tokens
1. Login with each user
2. Save the JWT tokens for each role

### Step 3: Test Admin Features
1. Use admin token to get all users
2. Use admin token to change a user's role

### Step 4: Test Teacher Features
1. Use teacher token to create courses
2. Use teacher token to view their courses
3. Use teacher token to delete a course

### Step 5: Test Student Features
1. Use student token to view all courses
2. Verify student cannot create courses (should get 403 error)

## 🔍 Error Responses

### 400 Bad Request
```json
{
  "message": "Please add all fields"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token"
}
```

### 403 Forbidden
```json
{
  "message": "User role 'student' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "message": "User not found"
}
```

### 500 Server Error
```json
{
  "message": "Error message details"
}
```

## 📝 Postman Collection

You can import this into Postman:

1. Create a new collection called "OK Education"
2. Add environment variables:
   - `base_url`: http://localhost:5000/api
   - `admin_token`: (paste after login)
   - `teacher_token`: (paste after login)
   - `student_token`: (paste after login)
3. Use `{{base_url}}` and `{{admin_token}}` in your requests

## 🎯 Quick Test Script (PowerShell)

```powershell
# Test server is running
Invoke-RestMethod -Uri "http://localhost:5000" -Method Get

# Register a user
$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "test123"
    role = "student"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" `
    -Method Post `
    -Body $body `
    -ContentType "application/json"
```

---

**Happy Testing! 🚀**
