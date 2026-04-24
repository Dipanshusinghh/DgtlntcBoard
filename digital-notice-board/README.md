# 📋 Digital Notice Board

A full-stack web application for managing and displaying notices, built with React, Node.js, Express, and MongoDB.

---

## 🚀 Features

### 👤 Public Users
- View all active notices sorted by pinned/latest
- Search notices by keyword
- Filter by category (General, Urgent, Event, Announcement, Holiday)
- Click any notice to view full details
- Auto-refreshes every 30 seconds
- Pagination (9 notices per page)
- Fully responsive UI
- 🌙 Dark mode toggle

### 🔐 Admin
- Secure JWT-based login/logout
- Create, edit, delete notices
- Upload images (JPG, PNG, GIF, WebP — up to 5MB)
- Pin important notices to the top
- Assign categories
- Dashboard with stats (total, pinned, urgent, active)
- Search & filter in admin view
- Change admin password

---

## 🗂 Project Structure

```
digital-notice-board/
├── client/                         # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js           # Top navigation bar
│   │   │   ├── NoticeCard.js       # Notice card component
│   │   │   ├── NoticeModal.js      # Public notice detail popup
│   │   │   ├── NoticeForm.js       # Admin create/edit form
│   │   │   ├── DeleteConfirm.js    # Delete confirmation modal
│   │   │   └── Pagination.js       # Page navigation
│   │   ├── context/
│   │   │   └── AuthContext.js      # Global auth state
│   │   ├── pages/
│   │   │   ├── HomePage.js         # Public notice listing
│   │   │   ├── LoginPage.js        # Admin login
│   │   │   └── DashboardPage.js    # Admin dashboard
│   │   ├── utils/
│   │   │   └── api.js              # Axios API helpers
│   │   ├── App.js                  # Router & app shell
│   │   ├── App.css                 # Global styles + design system
│   │   └── index.js
│   └── package.json
│
├── server/                         # Node.js + Express Backend
│   ├── middleware/
│   │   ├── auth.js                 # JWT protection middleware
│   │   └── upload.js               # Multer image upload config
│   ├── models/
│   │   ├── Admin.js                # Admin Mongoose schema
│   │   └── Notice.js               # Notice Mongoose schema
│   ├── routes/
│   │   ├── auth.js                 # Auth routes (login, me, change-pw)
│   │   └── notices.js              # CRUD routes for notices
│   ├── uploads/                    # Uploaded images (auto-created)
│   ├── index.js                    # Express server entry point
│   ├── .env.example                # Environment variable template
│   └── package.json
│
├── package.json                    # Root scripts (run both together)
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have these installed:
- [Node.js](https://nodejs.org/) v16+ 
- [MongoDB](https://www.mongodb.com/try/download/community) (local) **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- npm v8+

---

## 📦 Installation & Setup

### Step 1 — Clone / Download the project
```bash
cd digital-notice-board
```

### Step 2 — Install all dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### Step 3 — Configure the server environment
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/digital-notice-board
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@noticeboard.com
ADMIN_PASSWORD=Admin@123
```

> 💡 For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

---

## ▶️ Running the Application

### Option A — Run both together (from root)
```bash
npm run dev
```

### Option B — Run separately

**Terminal 1 — Backend:**
```bash
cd server
npm run dev    # uses nodemon for auto-reload
# OR
npm start      # production mode
```

**Terminal 2 — Frontend:**
```bash
cd client
npm start
```

The app will be available at:
- 🌐 Frontend: **http://localhost:3000**
- 🔌 Backend API: **http://localhost:5000**

---

## 🔑 Default Admin Credentials

```
Email:    admin@noticeboard.com
Password: Admin@123
```

> ⚠️ Change these in your `.env` file before deploying!

---

## 🌐 API Reference

| Method | Endpoint                | Auth | Description              |
|--------|-------------------------|------|--------------------------|
| POST   | `/api/auth/login`       | ❌   | Admin login              |
| GET    | `/api/auth/me`          | ✅   | Verify JWT token         |
| POST   | `/api/auth/change-password` | ✅ | Change admin password  |
| GET    | `/api/notices`          | ❌   | Get public notices       |
| GET    | `/api/notices/:id`      | ❌   | Get single notice        |
| GET    | `/api/notices/admin/all`| ✅   | Get all notices (admin)  |
| POST   | `/api/notices`          | ✅   | Create notice            |
| PUT    | `/api/notices/:id`      | ✅   | Update notice            |
| DELETE | `/api/notices/:id`      | ✅   | Delete notice            |

### Query Parameters (GET `/api/notices`)
| Param    | Type   | Description                    |
|----------|--------|--------------------------------|
| search   | string | Text search in title/content   |
| category | string | Filter by category             |
| page     | number | Page number (default: 1)       |
| limit    | number | Results per page (default: 10) |

---

## 🗄 Database Schemas

### Notice
```js
{
  title:     String (required, max 150)
  content:   String (required)
  category:  "General" | "Urgent" | "Event" | "Announcement" | "Holiday"
  image:     String (filename, optional)
  isPinned:  Boolean (default: false)
  isActive:  Boolean (default: true)
  createdAt: Date
  updatedAt: Date
}
```

### Admin
```js
{
  email:    String (unique, required)
  password: String (bcrypt hashed)
  createdAt: Date
}
```

---

## 🔒 Security Features

- Passwords hashed with **bcrypt** (10 salt rounds)
- JWT tokens expire after **7 days** (configurable)
- Admin routes protected by JWT middleware
- File upload validation (type + size)
- CORS configured for frontend origin only
- Environment variables for all secrets

---

## 🚀 Deployment Tips

### Frontend (Vercel / Netlify)
```bash
cd client && npm run build
```
Deploy the `build/` folder. Set the API base URL in an environment variable.

### Backend (Render / Railway / VPS)
- Set all `.env` variables in the hosting dashboard
- Use MongoDB Atlas for cloud database
- Ensure `uploads/` folder is writable (or use AWS S3 for images)

---

## 🐛 Troubleshooting

| Issue | Fix |
|-------|-----|
| `MongoDB connection error` | Make sure MongoDB is running locally, or check Atlas URI |
| `Cannot find module` | Run `npm install` inside `server/` and `client/` |
| `Port 3000 in use` | Kill the process or set `PORT=3001` in client |
| Images not loading | Check `server/uploads/` directory exists and has write permissions |
| Login fails | Verify ADMIN_EMAIL and ADMIN_PASSWORD in `.env` match what you're typing |

---

## 📝 License

MIT — Free to use, modify, and distribute.
