# Registration Fix 🔧

## Problem
Registration was failing because **port 5000 is blocked by Apple's AirPlay Receiver** on macOS.

## Solution ✅
Changed the backend port from **5000** to **5001**.

## What You Need to Do

### 1. Update your `.env` file
In `backend/.env`, change:
```env
PORT=5001
```

### 2. Restart your backend server
```bash
cd backend
# Stop the current server (Ctrl+C)
# Then restart:
npm start
```

### 3. The frontend is already updated
The frontend now points to `http://localhost:5001` automatically.

## Test It
1. Make sure backend is running on port 5001
2. Make sure MongoDB is running
3. Try registering a new user
4. It should work now! 🎉

## Why This Happened
On macOS, Apple's AirPlay Receiver service uses port 5000 by default. When you tried to start the backend on port 5000, it was blocked or conflicting with AirPlay.

## Alternative: Disable AirPlay Receiver
If you want to use port 5000, you can disable AirPlay Receiver:
1. System Settings → General → AirDrop & Handoff
2. Turn off "AirPlay Receiver"

But using port 5001 is easier! 😊


