# Quick Start Guide - OK Education

## 🚀 Quick Setup (3 Steps)

### Step 1: Start MongoDB
Make sure MongoDB is running on your system.

**Windows:**
```powershell
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
```

### Step 2: Start Backend Server
Open a terminal in the project root:

```powershell
cd backend
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
npm run dev
```

✅ Backend should be running on `http://localhost:5000`

### Step 3: Start Frontend
Open a NEW terminal in the project root:

```powershell
cd frontend
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
npm run dev
```

✅ Frontend should be running on `http://localhost:5173`

## 🎯 Test the Application

### Create Test Accounts

1. **Admin Account**
   - Name: Admin User
   - Email: admin@test.com
   - Password: admin123
   - Role: Admin

2. **Teacher Account**
   - Name: Teacher User
   - Email: teacher@test.com
   - Password: teacher123
   - Role: Teacher

3. **Student Account**
   - Name: Student User
   - Email: student@test.com
   - Password: student123
   - Role: Student

### Test Flow

1. **Register** all three accounts
2. **Login as Admin** → View and manage all users
3. **Login as Teacher** → Create some courses
4. **Login as Student** → View available courses

## 📋 Checklist

- [ ] MongoDB is installed and running
- [ ] Backend dependencies installed (`npm install` in backend folder)
- [ ] Frontend dependencies installed (`npm install` in frontend folder)
- [ ] Backend server running on port 5000
- [ ] Frontend app running on port 5173
- [ ] Can access `http://localhost:5173` in browser

## ⚠️ Common Issues

**Issue:** PowerShell script execution error
**Solution:** Run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force`

**Issue:** Port already in use
**Solution:** Kill the process using that port or change port in `.env` (backend) or `vite.config.js` (frontend)

**Issue:** Cannot connect to MongoDB
**Solution:** Make sure MongoDB service is running

**Issue:** CORS errors
**Solution:** Ensure backend is running and CORS is enabled (already configured)

## 🎓 Ready to Present

Your project is now ready! You have:
- ✅ Complete MERN stack application
- ✅ Multi-role authentication system
- ✅ Role-based dashboards
- ✅ RESTful API
- ✅ Modern, responsive UI
- ✅ Well-commented code
- ✅ Complete documentation

Good luck with your project! 🚀
