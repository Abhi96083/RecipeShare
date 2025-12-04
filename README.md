# Recipe Sharing Web Application 🍳

A full-stack web application where users can browse, search, and share their favorite recipes with the community. Built with React, Node.js, Express, MongoDB, and Cloudinary.

## ✨ Features

### User Features

-   **Browse Recipes**: View all recipes with beautiful card layouts
-   **Search & Filter**: Search by name, ingredients, tags, category, and difficulty
-   **Recipe Details**: View full recipe information including ingredients and step-by-step instructions
-   **User Authentication**: Register and login with JWT-based authentication
-   **Add Recipes**: Upload recipes with images, ingredients, and instructions
-   **Edit/Delete**: Manage your own recipes
-   **Like Recipes**: Favorite recipes you love
-   **My Recipes**: View all recipes you've created

### Technical Features

-   **Image Upload**: Upload images via Multer and store on Cloudinary
-   **Responsive Design**: Mobile-friendly interface using Tailwind CSS
-   **Modern UI**: Beautiful components using shadcn/ui
-   **Protected Routes**: Secure routes for authenticated users only
-   **RESTful API**: Well-structured backend API

## 🛠️ Tech Stack

### Frontend

-   **React.js** - UI library
-   **React Router** - Client-side routing
-   **Tailwind CSS** - Styling
-   **shadcn/ui** - UI components
-   **Axios** - HTTP client
-   **Lucide React** - Icons
-   **Vite** - Build tool

### Backend

-   **Node.js** - Runtime environment
-   **Express.js** - Web framework
-   **MongoDB** - Database
-   **Mongoose** - ODM for MongoDB
-   **JWT** - Authentication
-   **bcryptjs** - Password hashing
-   **Multer** - File upload handling
-   **Cloudinary** - Image storage

## 📁 Project Structure

```
recipe-sharing-app/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── recipeController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── upload.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   └── Recipe.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── recipeRoutes.js
│   ├── .env
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ui/ (shadcn components)
    │   │   ├── Navbar.jsx
    │   │   ├── RecipeCard.jsx
    │   │   ├── SearchBar.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── RecipeDetails.jsx
    │   │   ├── AddRecipe.jsx
    │   │   ├── EditRecipe.jsx
    │   │   └── MyRecipes.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

-   Node.js (v14 or higher)
-   MongoDB (local or MongoDB Atlas)
-   Cloudinary account (for image uploads)

### Installation

1. **Clone the repository**

    ```bash
    git clone <repository-url>
    cd recipe-sharing-app
    ```

2. **Setup Backend**

    ```bash
    cd backend
    npm install
    ```

3. **Configure Environment Variables**

    Create a `.env` file in the backend folder:

    ```env
    PORT=5000
    MONGODB_URI=mongodb://localhost:27017/recipe-sharing-app
    # Or use MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/recipe-sharing-app

    JWT_SECRET=your_jwt_secret_key_here
    NODE_ENV=development

    # Cloudinary Configuration
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
    ```

4. **Setup Cloudinary**

    - Go to [Cloudinary](https://cloudinary.com/) and create a free account
    - Get your Cloud Name, API Key, and API Secret from the dashboard
    - Add them to your `.env` file

5. **Setup Frontend**
    ```bash
    cd ../frontend
    npm install
    ```

### Running the Application

1. **Start MongoDB** (if running locally)

    ```bash
    mongod
    ```

2. **Start Backend Server**

    ```bash
    cd backend
    npm run dev
    ```

    Server will run on http://localhost:5000

3. **Start Frontend Development Server**
    ```bash
    cd frontend
    npm run dev
    ```
    Application will run on http://localhost:5173

## 📝 API Endpoints

### Authentication

-   `POST /api/auth/register` - Register a new user
-   `POST /api/auth/login` - Login user
-   `GET /api/auth/me` - Get current user (protected)

### Recipes

-   `GET /api/recipes` - Get all recipes (with optional filters)
-   `GET /api/recipes/:id` - Get recipe by ID
-   `GET /api/recipes/user/:userId` - Get user's recipes
-   `POST /api/recipes` - Create new recipe (protected)
-   `PUT /api/recipes/:id` - Update recipe (protected, author only)
-   `DELETE /api/recipes/:id` - Delete recipe (protected, author only)
-   `PUT /api/recipes/:id/like` - Like/Unlike recipe (protected)

### Query Parameters for GET /api/recipes

-   `search` - Search by title, description, or tags
-   `category` - Filter by category (Breakfast, Lunch, Dinner, etc.)
-   `difficulty` - Filter by difficulty (Easy, Medium, Hard)
-   `tags` - Filter by tags (comma-separated)

## 🎨 Features Walkthrough

### 1. Home Page

-   Displays all recipes in a grid layout
-   Search bar with filters for category and difficulty
-   Click on any recipe to view details

### 2. User Authentication

-   Register with username, email, and password
-   Login to access protected features
-   JWT token stored in localStorage

### 3. Add Recipe

-   Upload recipe image (max 5MB)
-   Add title, description, category, difficulty
-   Dynamic ingredient list
-   Step-by-step instructions
-   Add tags for better searchability

### 4. Recipe Details

-   Full recipe view with image
-   Ingredients list
-   Step-by-step instructions
-   Like/favorite functionality
-   Edit/delete buttons for recipe owner

### 5. My Recipes

-   View all your created recipes
-   Quick access to edit or view your recipes

## 🔐 Security Features

-   Password hashing with bcryptjs
-   JWT-based authentication
-   Protected routes for authenticated users
-   Author-only access for edit/delete operations
-   Input validation and sanitization

## 🎯 Future Enhancements

-   [ ] User profiles with avatar upload
-   [ ] Comments and ratings on recipes
-   [ ] Recipe categories and collections
-   [ ] Print recipe feature
-   [ ] Share recipes on social media
-   [ ] Advanced search with multiple filters
-   [ ] Recipe recommendations
-   [ ] Shopping list generator
-   [ ] Nutrition information
-   [ ] Recipe videos

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

Built with ❤️ by Your Name

---

**Happy Cooking! 🍳👨‍🍳**
