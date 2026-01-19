# 📁 File Index - OK Education Project

## 📚 Documentation Files (Root Directory)

| File | Description | When to Use |
|------|-------------|-------------|
| **README.md** | Complete project documentation | First read - comprehensive guide |
| **QUICKSTART.md** | Fast setup guide (3 steps) | When you want to get started quickly |
| **API_TESTING.md** | API endpoint testing guide | Testing backend APIs with Postman/curl |
| **ARCHITECTURE.md** | System architecture diagrams | Understanding system design |
| **PROJECT_SUMMARY.md** | Project overview & highlights | Quick reference, presentations |
| **CHECKLIST.md** | Testing & deployment checklist | Before demo/deployment |
| **FILE_INDEX.md** | This file - navigation guide | Finding specific files |
| **.gitignore** | Git ignore rules | Version control setup |

## 🔧 Backend Files

### Configuration
```
backend/
├── .env                    # Environment variables (MongoDB URI, JWT secret)
├── package.json            # Dependencies and scripts
└── server.js               # Main entry point, Express app setup
```

### Database Configuration
```
backend/config/
└── db.js                   # MongoDB connection logic
```

### Data Models
```
backend/models/
├── User.js                 # User schema (name, email, password, role)
└── Course.js               # Course schema (title, description, teacher)
```

### Middleware
```
backend/middleware/
├── authMiddleware.js       # JWT token verification
└── roleMiddleware.js       # Role-based access control
```

### API Routes
```
backend/routes/
├── authRoutes.js           # Authentication (register, login, get me)
├── userRoutes.js           # User management (admin only)
└── courseRoutes.js         # Course CRUD operations
```

## 🎨 Frontend Files

### Main Files
```
frontend/
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── index.html              # HTML entry point
```

### Source Files
```
frontend/src/
├── main.jsx                # React entry point
├── App.jsx                 # Main app component with routing
└── index.css               # Global styles
```

### Context (State Management)
```
frontend/src/context/
└── AuthContext.jsx         # Authentication state & methods
```

### Components
```
frontend/src/components/
└── ProtectedRoute.jsx      # Route protection component
```

### Pages
```
frontend/src/pages/
├── Login.jsx               # Login page
├── Register.jsx            # Registration page
├── AdminDashboard.jsx      # Admin dashboard (user management)
├── TeacherDashboard.jsx    # Teacher dashboard (course creation)
└── StudentDashboard.jsx    # Student dashboard (course viewing)
```

## 🗂️ Complete File Tree

```
FSD project/
│
├── 📄 Documentation Files
│   ├── README.md
│   ├── QUICKSTART.md
│   ├── API_TESTING.md
│   ├── ARCHITECTURE.md
│   ├── PROJECT_SUMMARY.md
│   ├── CHECKLIST.md
│   ├── FILE_INDEX.md
│   └── .gitignore
│
├── 📁 backend/
│   ├── 📁 config/
│   │   └── db.js
│   ├── 📁 middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── 📁 models/
│   │   ├── User.js
│   │   └── Course.js
│   ├── 📁 routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── courseRoutes.js
│   ├── 📁 node_modules/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
└── 📁 frontend/
    ├── 📁 src/
    │   ├── 📁 components/
    │   │   └── ProtectedRoute.jsx
    │   ├── 📁 context/
    │   │   └── AuthContext.jsx
    │   ├── 📁 pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── TeacherDashboard.jsx
    │   │   └── StudentDashboard.jsx
    │   ├── 📁 assets/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── 📁 node_modules/
    ├── 📁 public/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

## 🔍 Quick File Finder

### Need to...

**Configure MongoDB connection?**
→ `backend/.env` (change MONGO_URI)

**Change JWT secret?**
→ `backend/.env` (change JWT_SECRET)

**Modify User schema?**
→ `backend/models/User.js`

**Add new API endpoint?**
→ `backend/routes/` (choose appropriate route file)

**Change authentication logic?**
→ `backend/middleware/authMiddleware.js`

**Modify login page design?**
→ `frontend/src/pages/Login.jsx`

**Update global styles?**
→ `frontend/src/index.css`

**Change routing logic?**
→ `frontend/src/App.jsx`

**Modify auth state management?**
→ `frontend/src/context/AuthContext.jsx`

**Add new dashboard feature?**
→ `frontend/src/pages/[Role]Dashboard.jsx`

## 📊 File Statistics

### Backend
- **Total Files**: 9 core files
- **Models**: 2 (User, Course)
- **Routes**: 3 (Auth, User, Course)
- **Middleware**: 2 (Auth, Role)
- **Config**: 1 (Database)

### Frontend
- **Total Files**: 11 core files
- **Pages**: 5 (Login, Register, 3 Dashboards)
- **Components**: 1 (ProtectedRoute)
- **Context**: 1 (AuthContext)

### Documentation
- **Total Files**: 8 markdown files
- **Total Words**: ~15,000 words
- **Total Lines**: ~1,500 lines

## 🎯 File Purpose Summary

### Backend Files Purpose

| File | Primary Purpose | Key Functions |
|------|----------------|---------------|
| `server.js` | App initialization | Express setup, routes, middleware |
| `db.js` | Database connection | MongoDB connection |
| `User.js` | User data model | Schema, password hashing |
| `Course.js` | Course data model | Schema, teacher reference |
| `authMiddleware.js` | Authentication | JWT verification |
| `roleMiddleware.js` | Authorization | Role checking |
| `authRoutes.js` | Auth endpoints | Register, login, get user |
| `userRoutes.js` | User management | Get users, update roles |
| `courseRoutes.js` | Course management | CRUD operations |

### Frontend Files Purpose

| File | Primary Purpose | Key Functions |
|------|----------------|---------------|
| `main.jsx` | App entry point | React initialization |
| `App.jsx` | Routing setup | Route definitions |
| `AuthContext.jsx` | State management | User state, auth methods |
| `ProtectedRoute.jsx` | Route protection | Auth & role checking |
| `Login.jsx` | User login | Login form, validation |
| `Register.jsx` | User registration | Register form, validation |
| `AdminDashboard.jsx` | Admin interface | User management |
| `TeacherDashboard.jsx` | Teacher interface | Course creation |
| `StudentDashboard.jsx` | Student interface | Course viewing |
| `index.css` | Global styling | CSS variables, styles |

## 📖 Reading Order for New Developers

1. **Start Here**: `README.md` - Get project overview
2. **Quick Setup**: `QUICKSTART.md` - Get it running
3. **Architecture**: `ARCHITECTURE.md` - Understand design
4. **Backend Flow**: 
   - `server.js` → `routes/` → `middleware/` → `models/`
5. **Frontend Flow**: 
   - `main.jsx` → `App.jsx` → `context/` → `pages/`
6. **Testing**: `API_TESTING.md` - Test the APIs
7. **Deployment**: `CHECKLIST.md` - Prepare for production

## 🔧 Modification Guide

### To Add a New User Role:

1. Update `backend/models/User.js` - Add role to enum
2. Update `frontend/src/pages/Register.jsx` - Add to dropdown
3. Create new dashboard in `frontend/src/pages/`
4. Add route in `frontend/src/App.jsx`
5. Update role middleware if needed

### To Add a New Feature:

1. **Backend**: Add route in `backend/routes/`
2. **Frontend**: Create component/page in `frontend/src/`
3. **Context**: Update `AuthContext.jsx` if needed
4. **Styles**: Add CSS in `index.css`
5. **Docs**: Update `README.md` and `API_TESTING.md`

### To Change Database:

1. Update `backend/.env` - Change MONGO_URI
2. Restart backend server
3. Test connection

### To Deploy:

1. Follow `CHECKLIST.md`
2. Update environment variables
3. Build frontend: `npm run build`
4. Deploy backend and frontend separately

## 💡 Tips

- **Lost?** Start with `README.md`
- **Quick start?** Use `QUICKSTART.md`
- **Testing APIs?** Check `API_TESTING.md`
- **Before demo?** Review `CHECKLIST.md`
- **Understanding design?** Read `ARCHITECTURE.md`
- **Project overview?** See `PROJECT_SUMMARY.md`

---

**This index helps you navigate the entire project efficiently! 🚀**
