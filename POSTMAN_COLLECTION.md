# Postman Collection for MoodSpark API

## Setup Instructions

1. Open Postman
2. Create a new Collection called "MoodSpark"
3. Add the following requests

## Environment Variables (Optional)

Create a Postman environment with:
- `base_url`: `http://localhost:5000`
- `token`: (will be set automatically after login)

## API Requests

### 1. Register User

**Method:** POST  
**URL:** `{{base_url}}/api/auth/register`  
**Body (raw JSON):**
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "test123"
}
```

**Expected Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "testuser",
    "email": "test@example.com"
  }
}
```

**Note:** Copy the `token` value for use in protected routes.

---

### 2. Login User

**Method:** POST  
**URL:** `{{base_url}}/api/auth/login`  
**Body (raw JSON):**
```json
{
  "email": "test@example.com",
  "password": "test123"
}
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "testuser",
    "email": "test@example.com",
    "moodStreak": 0
  }
}
```

**Note:** Copy the `token` value and set it in the Authorization header for protected routes.

---

### 3. Get Challenge (No Auth Required)

**Method:** POST  
**URL:** `{{base_url}}/api/getChallenge`  
**Body (raw JSON):**
```json
{
  "mood": "happy"
}
```

**Valid Moods:** `happy`, `sad`, `angry`, `bored`, `anxious`, `excited`, `calm`, `tired`

**Expected Response:**
```json
{
  "message": "Challenge retrieved successfully",
  "challenge": {
    "_id": "507f1f77bcf86cd799439011",
    "mood": "happy",
    "text": "Call a friend and share something positive that happened today",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 4. Complete Challenge (Auth Required)

**Method:** POST  
**URL:** `{{base_url}}/api/completeChallenge`  
**Headers:**
```
Authorization: Bearer <your_token_here>
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "mood": "happy",
  "challenge": "Call a friend and share something positive that happened today"
}
```

**Expected Response:**
```json
{
  "message": "Challenge completed successfully",
  "moodStreak": 1,
  "totalChallenges": 1
}
```

---

### 5. Get User History (Auth Required)

**Method:** GET  
**URL:** `{{base_url}}/api/history`  
**Headers:**
```
Authorization: Bearer <your_token_here>
```

**Expected Response:**
```json
{
  "message": "History retrieved successfully",
  "history": [
    {
      "mood": "happy",
      "challenge": "Call a friend and share something positive that happened today",
      "date": "2024-01-01T12:00:00.000Z",
      "_id": "507f1f77bcf86cd799439011"
    }
  ],
  "moodStreak": 1
}
```

---

### 6. Health Check

**Method:** GET  
**URL:** `{{base_url}}/api/health`

**Expected Response:**
```json
{
  "message": "MoodSpark API is running!"
}
```

---

## Testing Workflow

1. **Register a new user** → Copy the token
2. **Login** (optional, to verify) → Copy the token
3. **Get a challenge** for any mood
4. **Complete the challenge** using the token from step 1 or 2
5. **Get history** to see completed challenges

## Error Responses

### 400 Bad Request
```json
{
  "message": "Please provide all fields"
}
```

### 401 Unauthorized
```json
{
  "message": "No token provided, authorization denied"
}
```

### 404 Not Found
```json
{
  "message": "No challenges found for this mood"
}
```

### 500 Server Error
```json
{
  "message": "Server error",
  "error": "Error details..."
}
```


