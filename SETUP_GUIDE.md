# Quick Setup Guide 🚀

This guide will help you set up the Recipe Sharing App quickly.

## Step 1: Install MongoDB

### Option A: Local MongoDB

1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install and start MongoDB service
3. MongoDB will run on `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud - Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Update the `.env` file with your connection string

## Step 2: Setup Cloudinary

1. Go to https://cloudinary.com/
2. Sign up for a free account
3. From your dashboard, copy:
    - Cloud Name
    - API Key
    - API Secret
4. Add these to the backend `.env` file

## Step 3: Configure Backend

1. Navigate to the backend folder:

    ```bash
    cd backend
    ```

2. The `.env` file is already created. Update it with your credentials:

    ```env
    PORT=5000

    # MongoDB - Choose one:
    # Local MongoDB:
    MONGODB_URI=mongodb://localhost:27017/recipe-sharing-app
    # OR MongoDB Atlas:
    # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recipe-sharing-app

    JWT_SECRET=recipe_sharing_jwt_secret_key_2025
    NODE_ENV=development

    # Cloudinary - Add your credentials:
    CLOUDINARY_CLOUD_NAME=your_cloud_name_here
    CLOUDINARY_API_KEY=your_api_key_here
    CLOUDINARY_API_SECRET=your_api_secret_here
    ```

3. Dependencies are already installed!

## Step 4: Start the Application

### Terminal 1 - Start Backend

```bash
cd backend
npm run dev
```

You should see:

```
Server is running on port 5000
MongoDB Connected: ...
```

### Terminal 2 - Start Frontend

```bash
cd frontend
npm run dev
```

You should see:

```
  VITE v... ready in ... ms

  ➜  Local:   http://localhost:5173/
```

## Step 5: Open the Application

Open your browser and go to: **http://localhost:5173**

## First Time Usage

1. Click **Register** to create a new account
2. Fill in your details (username, email, password)
3. After registration, you'll be automatically logged in
4. Click **Add Recipe** to create your first recipe
5. Upload an image, add details, ingredients, and instructions
6. Submit and view your recipe!

## Testing the Features

### As a Guest (Not Logged In):

-   ✅ Browse all recipes
-   ✅ Search and filter recipes
-   ✅ View recipe details
-   ❌ Cannot add, edit, or like recipes

### As a Logged-In User:

-   ✅ All guest features
-   ✅ Add new recipes
-   ✅ Edit/delete your own recipes
-   ✅ Like recipes
-   ✅ View "My Recipes" page

## Common Issues & Solutions

### Issue: MongoDB Connection Error

**Solution**:

-   Make sure MongoDB is running (if using local)
-   Check your connection string in `.env`
-   For Atlas, make sure your IP is whitelisted

### Issue: Cloudinary Upload Error

**Solution**:

-   Verify your Cloudinary credentials in `.env`
-   Make sure there are no extra spaces in the credentials
-   Check that your API key is active

### Issue: Port Already in Use

**Solution**:

```bash
# Kill process on port 5000 (backend)
npx kill-port 5000

# Kill process on port 5173 (frontend)
npx kill-port 5173
```

### Issue: CORS Error

**Solution**:

-   Make sure backend is running on port 5000
-   Frontend should be on port 5173
-   CORS is already configured in the backend

## API Testing (Optional)

You can test the API using tools like Postman or curl:

### Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get All Recipes

```bash
curl http://localhost:5000/api/recipes
```

## Project Structure Quick Reference

```
backend/
├── server.js          # Main server file
├── .env              # Environment variables (UPDATE THIS!)
├── config/           # Database & Cloudinary config
├── models/           # User & Recipe schemas
├── controllers/      # Business logic
├── routes/           # API routes
└── middleware/       # Auth, upload, error handling

frontend/
├── src/
│   ├── App.jsx       # Main app component
│   ├── pages/        # All page components
│   ├── components/   # Reusable components
│   ├── context/      # Auth context
│   └── services/     # API calls
```

## What's Already Done ✅

-   ✅ Backend fully implemented with all APIs
-   ✅ Frontend fully implemented with all pages
-   ✅ Authentication system (register, login, JWT)
-   ✅ Recipe CRUD operations
-   ✅ Image upload with Cloudinary
-   ✅ Search and filter functionality
-   ✅ Like/favorite recipes
-   ✅ Protected routes
-   ✅ Responsive design with Tailwind CSS
-   ✅ Beautiful UI with shadcn/ui components

## Next Steps

1. **Update `.env` file** with your MongoDB and Cloudinary credentials
2. **Start both servers** (backend and frontend)
3. **Create an account** and start sharing recipes!
4. **Customize** the app as you like

## Need Help?

-   Check the main README.md for detailed documentation
-   Review the API endpoints section
-   Check the console logs for error messages
-   Make sure all environment variables are set correctly

---

**Enjoy building your recipe community! 🍳**
