# OK Education - Multi-Role System

A beginner-friendly MERN stack application implementing a multi-role user system for an educational platform.

## 🎯 Features

### Three User Roles:
- **Admin**: Manage users and assign roles
- **Teacher**: Create and manage courses
- **Student**: View available courses

### Key Functionality:
- ✅ JWT-based authentication
- ✅ Role-based authorization
- ✅ Protected routes
- ✅ User registration with role selection
- ✅ Secure password hashing
- ✅ RESTful API design
- ✅ Responsive UI design

## 📁 Project Structure

```
FSD project/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT verification
│   │   └── roleMiddleware.js  # Role-based access control
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Course.js          # Course schema
│   ├── routes/
│   │   ├── authRoutes.js      # Authentication routes
│   │   ├── userRoutes.js      # User management (Admin)
│   │   └── courseRoutes.js    # Course routes
│   ├── .env                   # Environment variables
│   ├── server.js              # Express server entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── ProtectedRoute.jsx  # Route protection
    │   ├── context/
    │   │   └── AuthContext.jsx     # Auth state management
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── TeacherDashboard.jsx
    │   │   └── StudentDashboard.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── package.json
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

### Step 1: MongoDB Setup

**Option A: Local MongoDB**
1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

**Option B: MongoDB Atlas (Cloud)**
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Update `.env` file in backend with your Atlas URI

### Step 2: Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
   npm install
   ```

3. Configure environment variables:
   - Open `backend/.env`
   - Update `MONGO_URI` if using MongoDB Atlas
   - Change `JWT_SECRET` to a secure random string

4. Start the backend server:
   ```bash
   npm run dev
   ```
   
   The server will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. Open a new terminal and navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   
   The app will run on `http://localhost:5173`

## 📝 Usage Guide

### 1. Register Users

1. Open `http://localhost:5173` in your browser
2. Click "Register here"
3. Create three test accounts:
   - **Admin User**: Select "Admin" role
   - **Teacher User**: Select "Teacher" role
   - **Student User**: Select "Student" role

### 2. Test Admin Features

1. Login with admin credentials
2. You'll see the Admin Dashboard
3. View all registered users
4. Change user roles using the dropdown

### 3. Test Teacher Features

1. Logout and login with teacher credentials
2. You'll see the Teacher Dashboard
3. Click "+ Add New Course"
4. Fill in course details and submit
5. View your created courses
6. Delete courses if needed

### 4. Test Student Features

1. Logout and login with student credentials
2. You'll see the Student Dashboard
3. Browse all available courses
4. View course details and instructor information

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### User Management (Admin Only)
- `GET /api/users` - Get all users
- `PUT /api/users/:id/role` - Update user role

### Courses
- `GET /api/courses` - Get all courses (Protected)
- `POST /api/courses` - Create course (Teacher/Admin)
- `GET /api/courses/my-courses` - Get teacher's courses (Teacher/Admin)
- `DELETE /api/courses/:id` - Delete course (Teacher/Admin)

## 🔐 Security Features

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Protected routes with middleware
- Role-based access control
- CORS enabled for frontend-backend communication

## 🎨 Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables
- **cors** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **Context API** - State management

## 🐛 Troubleshooting

### Backend won't start
- Ensure MongoDB is running
- Check if port 5000 is available
- Verify `.env` file exists and has correct values

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Verify API_URL in AuthContext.jsx

### Login fails
- Check MongoDB connection
- Verify user exists in database
- Check browser console for errors

### PowerShell execution policy error
- Run: `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force`
- Then run your npm commands

## 📚 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Introduction](https://jwt.io/introduction)

## 🎓 Project Enhancements (Optional)

For making this a more advanced project, consider adding:

1. **Email Verification** - Verify user emails on registration
2. **Password Reset** - Forgot password functionality
3. **Course Enrollment** - Students can enroll in courses
4. **File Uploads** - Upload course materials
5. **Comments/Reviews** - Students can review courses
6. **Search & Filter** - Search courses by title/teacher
7. **Pagination** - For large datasets
8. **Profile Management** - Users can update their profiles
9. **Dashboard Analytics** - Charts and statistics
10. **Real-time Notifications** - Using Socket.io

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Created as a beginner-friendly MERN stack project for college students.

---

**Happy Coding! 🚀**
