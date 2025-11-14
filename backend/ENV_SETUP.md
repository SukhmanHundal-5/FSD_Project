# .env File Setup Guide

## Quick Setup

1. **Navigate to the backend folder:**
   ```bash
   cd backend
   ```

2. **Create a `.env` file** (you can copy from `.env.example` or create it manually)

3. **Add these three lines:**

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/moodspark
JWT_SECRET=my_super_secret_key_12345
```

**Note:** On macOS, port 5000 is often used by AirPlay Receiver. We use 5001 instead to avoid conflicts.

## What Each Variable Does

### `PORT=5000`
- The port your backend server will run on
- Default is 5000, you can change it if needed

### `MONGODB_URI=mongodb://localhost:27017/moodspark`
- **If using Docker:** Keep it as `mongodb://mongo:27017/moodspark`
- **If running MongoDB locally:** Use `mongodb://localhost:27017/moodspark`
- **If using MongoDB Atlas (cloud):** Use your Atlas connection string like:
  ```
  mongodb+srv://username:password@cluster.mongodb.net/moodspark
  ```

### `JWT_SECRET=my_super_secret_key_12345`
- A secret key used to sign JWT tokens
- **IMPORTANT:** Use a long, random string in production!
- You can use any string you want for development
- Example: `JWT_SECRET=my_awesome_secret_key_that_no_one_knows_123456789`

## Example .env File

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/moodspark
JWT_SECRET=dev_secret_key_12345_change_in_production
```

## Quick Copy-Paste Template

Just copy this into your `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/moodspark
JWT_SECRET=dev_secret_key_12345
```

That's it! 🎉

