# Troubleshooting Guide 🔧

Common issues and their solutions for the Recipe Sharing App.

## Installation Issues

### Issue: `npm install` fails

**Symptoms:**

-   Error messages during dependency installation
-   Missing packages

**Solutions:**

1. Clear npm cache:

    ```bash
    npm cache clean --force
    ```

2. Delete `node_modules` and reinstall:

    ```bash
    rm -rf node_modules
    npm install
    ```

3. Update npm:

    ```bash
    npm install -g npm@latest
    ```

4. Try with legacy peer deps:
    ```bash
    npm install --legacy-peer-deps
    ```

## Backend Issues

### Issue: "Cannot connect to MongoDB"

**Symptoms:**

```
Error: connect ECONNREFUSED 127.0.0.1:27017
MongooseError: Operation `users.findOne()` buffering timed out
```

**Solutions:**

1. **For Local MongoDB:**

    - Check if MongoDB is running:

        ```bash
        # Windows
        net start MongoDB

        # Mac
        brew services start mongodb-community

        # Linux
        sudo systemctl start mongod
        ```

2. **For MongoDB Atlas:**

    - Check your connection string format:
        ```
        mongodb+srv://username:password@cluster.mongodb.net/dbname
        ```
    - Whitelist your IP address in Atlas dashboard
    - Ensure password doesn't contain special characters (or encode them)

3. **Verify `.env` file:**
    ```env
    MONGODB_URI=mongodb://localhost:27017/recipe-sharing-app
    # OR
    MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/recipe-sharing-app
    ```

### Issue: "Cloudinary upload failed"

**Symptoms:**

```
Error: Invalid cloud_name
Upload failed: 401 Unauthorized
```

**Solutions:**

1. **Check credentials in `.env`:**

    ```env
    CLOUDINARY_CLOUD_NAME=your_actual_cloud_name
    CLOUDINARY_API_KEY=your_actual_api_key
    CLOUDINARY_API_SECRET=your_actual_api_secret
    ```

2. **Verify credentials are correct:**

    - Go to Cloudinary dashboard
    - Copy Cloud Name, API Key, and API Secret
    - Ensure no extra spaces or quotes

3. **Test credentials:**
    - Try uploading an image manually in Cloudinary dashboard
    - Check if API is enabled in your account

### Issue: "JWT token invalid"

**Symptoms:**

```
Error: jwt malformed
Error: invalid token
Not authorized, token failed
```

**Solutions:**

1. **Clear localStorage and login again:**

    ```javascript
    // In browser console:
    localStorage.clear();
    ```

2. **Check JWT_SECRET in `.env`:**

    ```env
    JWT_SECRET=your_long_random_secret_key_here
    ```

3. **Restart backend server after changing `.env`**

### Issue: Port already in use

**Symptoms:**

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**

1. **Kill the process using the port:**

    ```bash
    # Windows
    netstat -ano | findstr :5000
    taskkill /PID <PID> /F

    # Mac/Linux
    lsof -ti:5000 | xargs kill -9
    ```

2. **Change port in `.env`:**
    ```env
    PORT=5001
    ```

## Frontend Issues

### Issue: "Cannot connect to backend"

**Symptoms:**

```
Network Error
ERR_CONNECTION_REFUSED
```

**Solutions:**

1. **Verify backend is running:**

    - Check terminal for "Server is running on port 5000"
    - Visit http://localhost:5000 - should show "Recipe Sharing API is running!"

2. **Check API URL in frontend:**

    - File: `frontend/src/services/api.js`
    - Should be: `const API_URL = 'http://localhost:5000/api';`

3. **Check CORS settings:**
    - Backend `server.js` should have:
        ```javascript
        app.use(cors());
        ```

### Issue: "Module not found" errors

**Symptoms:**

```
Cannot find module '@/components/ui/button'
Module not found: Error: Can't resolve 'react-router-dom'
```

**Solutions:**

1. **Reinstall dependencies:**

    ```bash
    cd frontend
    rm -rf node_modules
    npm install
    ```

2. **Check path aliases:**

    - Verify `jsconfig.json` exists
    - Check `vite.config.js` has correct path resolution

3. **Install missing package:**
    ```bash
    npm install <package-name>
    ```

### Issue: Tailwind styles not working

**Symptoms:**

-   Plain HTML with no styling
-   Classes not applying

**Solutions:**

1. **Check Tailwind import in `index.css`:**

    ```css
    @import "tailwindcss";
    ```

2. **Restart dev server:**

    ```bash
    npm run dev
    ```

3. **Clear browser cache:**
    - Hard reload: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

## Application Issues

### Issue: Images not uploading

**Symptoms:**

-   Error message when adding recipe
-   Image doesn't appear after upload

**Solutions:**

1. **Check image size:**

    - Must be under 5MB
    - Compress large images before upload

2. **Check file format:**

    - Allowed: JPG, JPEG, PNG, GIF, WEBP
    - Not allowed: SVG, BMP, TIFF

3. **Verify Cloudinary credentials** (see above)

4. **Check browser console for errors**

### Issue: Cannot edit/delete recipe

**Symptoms:**

-   Edit/delete buttons not showing
-   "Not authorized" error

**Solutions:**

1. **Verify you're logged in:**

    - Check if user icon appears in navbar
    - Try logging out and back in

2. **Verify you're the recipe author:**

    - Only recipe creators can edit/delete their recipes

3. **Check token expiration:**
    - Tokens expire after 30 days
    - Login again if expired

### Issue: Search not working

**Symptoms:**

-   No results when searching
-   Filters don't apply

**Solutions:**

1. **Check MongoDB text index:**

    - Index is created automatically in Recipe model
    - Restart backend if just created

2. **Try different search terms:**

    - Search is case-insensitive
    - Try searching by single words

3. **Clear filters:**
    - Click the X button to clear all filters

### Issue: Like button not working

**Symptoms:**

-   Like count doesn't update
-   Heart doesn't fill

**Solutions:**

1. **Verify you're logged in:**

    - Login required to like recipes

2. **Check browser console for errors**

3. **Refresh the page:**
    - Sometimes state doesn't update immediately

## Development Issues

### Issue: Hot reload not working (Vite)

**Symptoms:**

-   Changes don't reflect in browser
-   Need to manually refresh

**Solutions:**

1. **Restart dev server:**

    ```bash
    npm run dev
    ```

2. **Check file is saved**

3. **Clear browser cache**

### Issue: ESLint errors

**Symptoms:**

-   Red squiggly lines in editor
-   Build warnings

**Solutions:**

1. **Fix reported issues** or

2. **Disable ESLint temporarily:**
    - Remove or rename `eslint.config.js`

## Database Issues

### Issue: Duplicate key error

**Symptoms:**

```
MongoServerError: E11000 duplicate key error
```

**Solutions:**

1. **Username or email already exists:**

    - Use a different username/email
    - Check existing users in database

2. **Clear test data:**
    ```javascript
    // In MongoDB shell or Compass
    use recipe-sharing-app
    db.users.deleteMany({})
    db.recipes.deleteMany({})
    ```

### Issue: Validation errors

**Symptoms:**

```
ValidationError: Path `title` is required
```

**Solutions:**

1. **Fill all required fields:**

    - Title, description, category, difficulty, etc.
    - Check for asterisks (\*) on form labels

2. **Check data format:**
    - Email must be valid format
    - Numbers for cooking time and servings

## Deployment Issues

### Issue: Environment variables not working in production

**Solutions:**

1. **Set environment variables in hosting platform:**

    - Render: Dashboard → Environment → Add variables
    - Vercel: Settings → Environment Variables

2. **Don't use `.env` file in production:**
    - Use platform's environment variable settings

### Issue: Build fails

**Solutions:**

1. **Check Node.js version:**

    - Use Node.js 18+ for best compatibility

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Check for syntax errors**

## Quick Diagnostic Checklist

When something doesn't work, check:

-   [ ] Backend server is running (port 5000)
-   [ ] Frontend dev server is running (port 5173)
-   [ ] MongoDB is connected
-   [ ] `.env` file has correct values
-   [ ] All dependencies installed (`npm install` in both folders)
-   [ ] Cloudinary credentials are correct
-   [ ] Browser console shows no errors
-   [ ] Terminal shows no errors
-   [ ] You're logged in (for protected features)
-   [ ] Internet connection is stable

## Getting Help

If you still have issues:

1. **Check browser console:**

    - Press F12 → Console tab
    - Look for red error messages

2. **Check terminal output:**

    - Look for error messages in backend/frontend terminals

3. **Check MongoDB logs:**

    - If using local MongoDB, check logs

4. **Verify file paths:**

    - All import statements correct
    - Components in right folders

5. **Test API with Postman/curl:**
    - Verify backend is responding correctly

## Prevention Tips

1. **Always check `.env` file first**
2. **Keep dependencies updated**
3. **Use latest LTS Node.js version**
4. **Clear cache when updating packages**
5. **Test features after each change**
6. **Keep backup of working `.env` file**
7. **Read error messages carefully**
8. **Check documentation for packages**

## Emergency Reset

If all else fails, complete reset:

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
# Verify .env file
npm run dev

# Frontend
cd frontend
rm -rf node_modules package-lock.json dist
npm install
npm run dev
```

---

**Still stuck?** Double-check the SETUP_GUIDE.md and README.md for detailed instructions!

**Remember:** Most issues are related to:

1. Missing/incorrect environment variables (60%)
2. MongoDB not running (20%)
3. Missing dependencies (10%)
4. Other (10%)

Happy troubleshooting! 🔧
