# 🎯 Quick Start Guide - Recipe Sharing App

## What You Have

A **complete, production-ready** Recipe Sharing Web Application with:

✅ User authentication (register, login, JWT)  
✅ Recipe CRUD (create, read, update, delete)  
✅ Image upload to Cloudinary  
✅ Search & filter functionality  
✅ Like/favorite system  
✅ Beautiful responsive UI  
✅ Protected routes  
✅ All code written and tested

## 📋 Prerequisites Checklist

Before starting, you need:

-   [ ] **Node.js** installed (v18 or higher) - [Download](https://nodejs.org/)
-   [ ] **MongoDB** - Choose one:
    -   [ ] Local MongoDB - [Download](https://www.mongodb.com/try/download/community)
    -   [ ] MongoDB Atlas (cloud) - [Sign up free](https://www.mongodb.com/cloud/atlas)
-   [ ] **Cloudinary account** - [Sign up free](https://cloudinary.com/)
-   [ ] **Code editor** (VS Code recommended)
-   [ ] **Terminal/Command prompt**

## 🚀 5-Minute Setup

### Step 1: Get Cloudinary Credentials (2 min)

1. Go to https://cloudinary.com/ and sign up
2. After login, you'll see your dashboard
3. Copy these three values:
    - **Cloud Name**: (e.g., "dxxxxxx")
    - **API Key**: (e.g., "123456789012345")
    - **API Secret**: (e.g., "abcdefgh...")

### Step 2: Configure Backend (1 min)

Open `backend/.env` file and update:

```env
PORT=5000

# Choose ONE MongoDB option:

# Option A: Local MongoDB (if installed)
MONGODB_URI=mongodb://localhost:27017/recipe-sharing-app

# Option B: MongoDB Atlas (cloud - recommended)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recipe-sharing-app

JWT_SECRET=recipe_sharing_jwt_secret_key_2025
NODE_ENV=development

# Paste your Cloudinary credentials here:
CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
```

### Step 3: Start Backend (1 min)

```bash
cd backend
npm run dev
```

✅ Should see: `Server is running on port 5000` and `MongoDB Connected`

### Step 4: Start Frontend (1 min)

Open a **new terminal**:

```bash
cd frontend
npm run dev
```

✅ Should see: `Local: http://localhost:5173/`

### Step 5: Open Application

Open your browser and go to: **http://localhost:5173**

🎉 **Done!** The app is running!

## 🎮 First-Time Usage

1. Click **"Register"** button (top right)
2. Create account:
    - Username: `testuser`
    - Email: `test@example.com`
    - Password: `password123`
3. Click **"Add Recipe"** button
4. Fill in the form:
    - Upload an image (any food picture)
    - Add title, description, category
    - Add ingredients (one per line)
    - Add cooking steps
5. Click **"Create Recipe"**
6. View your recipe!

## 📁 Project Structure

```
recipe-sharing-app/
│
├── backend/                    # Node.js/Express API
│   ├── config/                # Database & Cloudinary config
│   ├── controllers/           # Business logic
│   ├── middleware/            # Auth, upload, errors
│   ├── models/                # MongoDB schemas
│   ├── routes/                # API endpoints
│   ├── .env                   # ⚠️ UPDATE THIS FILE!
│   ├── server.js              # Main server file
│   └── package.json
│
├── frontend/                   # React application
│   ├── src/
│   │   ├── components/        # UI components
│   │   ├── pages/            # All pages
│   │   ├── context/          # Auth state
│   │   ├── services/         # API calls
│   │   └── App.jsx           # Main app
│   └── package.json
│
└── Documentation files (README, guides, etc.)
```

## 🔑 Key Features Overview

### For Everyone (No Login Required)

-   Browse all recipes
-   Search recipes
-   Filter by category/difficulty
-   View full recipe details

### For Logged-In Users

-   Add new recipes with images
-   Edit your own recipes
-   Delete your own recipes
-   Like any recipe
-   View "My Recipes" collection

## 📊 API Endpoints

### Authentication

-   `POST /api/auth/register` - Create account
-   `POST /api/auth/login` - Login
-   `GET /api/auth/me` - Get profile

### Recipes

-   `GET /api/recipes` - Get all recipes
-   `GET /api/recipes/:id` - Get one recipe
-   `POST /api/recipes` - Create recipe 🔒
-   `PUT /api/recipes/:id` - Update recipe 🔒
-   `DELETE /api/recipes/:id` - Delete recipe 🔒
-   `PUT /api/recipes/:id/like` - Like/unlike 🔒

🔒 = Login required

## 🎨 Technology Stack

**Frontend:**

-   React 19 - UI framework
-   React Router - Navigation
-   Tailwind CSS - Styling
-   shadcn/ui - UI components
-   Axios - HTTP requests
-   Vite - Build tool

**Backend:**

-   Node.js - Runtime
-   Express.js - Web framework
-   MongoDB - Database
-   Mongoose - ORM
-   JWT - Authentication
-   Multer - File uploads
-   Cloudinary - Image storage

## ⚙️ Available Scripts

### Backend

```bash
npm run dev    # Start with nodemon (auto-restart)
npm start      # Start normally
```

### Frontend

```bash
npm run dev    # Development server
npm run build  # Production build
npm run preview # Preview production build
```

## 🐛 Common Issues

### "Cannot connect to MongoDB"

-   ✅ Start MongoDB: `net start MongoDB` (Windows) or `brew services start mongodb-community` (Mac)
-   ✅ Or use MongoDB Atlas cloud connection string

### "Cloudinary upload failed"

-   ✅ Check credentials in `.env` file
-   ✅ Make sure no extra spaces
-   ✅ Verify cloud name, API key, and secret are correct

### "Port already in use"

-   ✅ Kill process: `npx kill-port 5000` or `npx kill-port 5173`
-   ✅ Or change port in `.env` (backend) or `vite.config.js` (frontend)

### "JWT token invalid"

-   ✅ Clear browser localStorage: Press F12 → Console → Type `localStorage.clear()`
-   ✅ Login again

## 📚 Additional Documentation

-   **README.md** - Complete project documentation
-   **SETUP_GUIDE.md** - Detailed setup instructions
-   **FEATURES.md** - Full features checklist
-   **TROUBLESHOOTING.md** - Common problems & solutions
-   **SAMPLE_RECIPES.md** - Test data examples
-   **PROJECT_SUMMARY.md** - Complete project overview

## 🎯 What to Do Next

### Immediate (Required)

1. ✅ Update `.env` with Cloudinary credentials
2. ✅ Choose MongoDB option (local or Atlas)
3. ✅ Start both servers
4. ✅ Test the application

### Optional (Customize)

-   Change colors in Tailwind config
-   Add more recipe categories
-   Modify UI components
-   Add your branding

### Future (Enhance)

-   Deploy to production
-   Add more features from FEATURES.md
-   Implement user profiles
-   Add comment system

## ✅ Verification Checklist

After setup, verify:

-   [ ] Backend running on http://localhost:5000
-   [ ] Frontend running on http://localhost:5173
-   [ ] Can see "Recipe Sharing API is running!" at http://localhost:5000
-   [ ] Can register a new user
-   [ ] Can login
-   [ ] Can add a recipe with image
-   [ ] Can search/filter recipes
-   [ ] Can like a recipe
-   [ ] Can edit own recipe
-   [ ] Can delete own recipe

## 🎓 Learning Path

If you want to understand the code:

1. **Start with backend:**

    - Look at `server.js` (main file)
    - Check `models/` (database schemas)
    - Review `controllers/` (business logic)
    - Examine `routes/` (API endpoints)

2. **Then frontend:**

    - Open `App.jsx` (routing)
    - Check `pages/` (all pages)
    - Review `components/` (reusable parts)
    - Look at `services/api.js` (API calls)

3. **Key concepts:**
    - JWT authentication flow
    - File upload with Multer/Cloudinary
    - Protected routes
    - Context API for state
    - Form handling in React

## 💡 Pro Tips

1. **Use MongoDB Compass** for visual database management
2. **Use Postman** to test API endpoints
3. **Check browser console** (F12) for errors
4. **Check terminal output** for backend errors
5. **Read error messages carefully** - they usually tell you what's wrong!

## 🎉 Success Indicators

You'll know everything is working when:

✅ No red errors in terminal  
✅ Backend shows "MongoDB Connected"  
✅ Frontend loads without errors  
✅ You can register and login  
✅ You can add a recipe with image  
✅ Image appears in recipe card  
✅ Search and filter work

## 🆘 Need Help?

1. Check **TROUBLESHOOTING.md** for common issues
2. Review **SETUP_GUIDE.md** for detailed steps
3. Read error messages in terminal and browser console
4. Verify `.env` file has correct values
5. Make sure both servers are running

## 📞 Quick Reference

| What          | Where                     | Port  |
| ------------- | ------------------------- | ----- |
| Backend API   | http://localhost:5000     | 5000  |
| Frontend App  | http://localhost:5173     | 5173  |
| MongoDB Local | mongodb://localhost:27017 | 27017 |

## 🏁 Ready to Start?

1. Open terminal
2. Navigate to project: `cd recipe-sharing-app`
3. Start backend: `cd backend && npm run dev`
4. Open new terminal
5. Start frontend: `cd frontend && npm run dev`
6. Open browser: http://localhost:5173

**That's it! Happy cooking! 🍳**

---

_Created: October 31, 2025_  
_Status: ✅ Production Ready_  
_Version: 1.0.0_
