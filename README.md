# MoodSpark 🌈

A full-stack MERN application that generates personalized challenges based on your current mood. Track your progress, build streaks, and improve your well-being one challenge at a time!

## 🚀 Features

- **User Authentication**: Secure JWT-based login and registration
- **Mood-Based Challenges**: Get personalized challenges for 8 different moods (happy, sad, angry, bored, anxious, excited, calm, tired)
- **Progress Tracking**: View your complete challenge history
- **Mood Streaks**: Track consecutive days of completing challenges
- **Modern UI**: Beautiful, responsive design with TailwindCSS
- **Docker Support**: Easy deployment with Docker Compose

## 🛠 Tech Stack

- **Frontend**: React 18, React Router, Axios, TailwindCSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Containerization**: Docker & Docker Compose

## 📁 Project Structure

```
MoodSpark/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── Dockerfile
│   ├── routes/
│   │   ├── auth.js
│   │   └── challenge.js
│   ├── models/
│   │   ├── User.js
│   │   └── Challenge.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── controllers/
│       ├── authController.js
│       └── challengeController.js
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── MoodPage.jsx
│   │   │   └── HistoryPage.jsx
│   │   ├── components/
│   │   │   ├── MoodPicker.jsx
│   │   │   ├── ChallengeCard.jsx
│   │   │   └── Navbar.jsx
│   │   └── context/
│   │       └── AuthContext.js
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (or use Docker)
- Docker & Docker Compose (optional, for containerized setup)

### Option 1: Using Docker (Recommended)

1. **Clone or navigate to the project directory**
   ```bash
   cd MoodSpark
   ```

2. **Start all services with Docker Compose**
   ```bash
   docker-compose up --build
   ```

   This will start:
   - MongoDB on port 27017
   - Backend API on port 5000
   - Frontend on port 3000

3. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5001
- API Health Check: http://localhost:5001/api/health

### Option 2: Local Development

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** (copy from `.env.example`)
   ```bash
   cp .env.example .env
   ```

4. **Update `.env` with your MongoDB connection string**
   ```env
   PORT=5001
   MONGODB_URI=mongodb://localhost:27017/moodspark
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   ```
   
   **Note:** Port 5000 is often used by AirPlay on macOS, so we use 5001 instead.

5. **Start MongoDB** (if not using Docker)
   ```bash
   mongod
   ```

6. **Start the backend server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

#### Frontend Setup

1. **Navigate to frontend directory** (in a new terminal)
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - The app will automatically open at http://localhost:3000

## 📡 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
  **URL:** `http://localhost:5001/api/auth/register`

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
  **URL:** `http://localhost:5001/api/auth/login`

### Challenges (Protected Routes - require JWT token)

- `POST /api/getChallenge` - Get a random challenge for a mood
  ```json
  {
    "mood": "happy"
  }
  ```

- `POST /api/completeChallenge` - Mark a challenge as completed
  ```json
  {
    "mood": "happy",
    "challenge": "Call a friend and share something positive"
  }
  ```

- `GET /api/history` - Get user's challenge history

### Health Check

- `GET /api/health` - Check if API is running

## 🧪 Testing with Postman

1. **Register a new user**
   - Method: POST
   - URL: http://localhost:5000/api/auth/register
   - Body (JSON):
     ```json
     {
       "username": "testuser",
       "email": "test@example.com",
       "password": "test123"
     }
     ```
   - Copy the `token` from the response

2. **Login**
   - Method: POST
   - URL: http://localhost:5000/api/auth/login
   - Body (JSON):
     ```json
     {
       "email": "test@example.com",
       "password": "test123"
     }
     ```

3. **Get a challenge** (No auth required)
   - Method: POST
   - URL: http://localhost:5000/api/getChallenge
   - Body (JSON):
     ```json
     {
       "mood": "happy"
     }
     ```

4. **Complete a challenge** (Auth required)
   - Method: POST
   - URL: http://localhost:5000/api/completeChallenge
   - Headers:
     ```
     Authorization: Bearer <your_token_here>
     ```
   - Body (JSON):
     ```json
     {
       "mood": "happy",
       "challenge": "Call a friend and share something positive"
     }
     ```

5. **Get history** (Auth required)
   - Method: GET
   - URL: http://localhost:5000/api/history
   - Headers:
     ```
     Authorization: Bearer <your_token_here>
     ```

## 🎨 Available Moods

- 😊 Happy
- 😢 Sad
- 😠 Angry
- 😑 Bored
- 😰 Anxious
- 🤩 Excited
- 😌 Calm
- 😴 Tired

## 🔒 Security Features

- Passwords are hashed using bcryptjs
- JWT tokens for secure authentication
- Protected routes with middleware
- Input validation on all endpoints

## 📝 Environment Variables

### Backend (.env)

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/moodspark
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

**Note:** Port 5000 is often occupied by AirPlay on macOS, so we use 5001.

**⚠️ Important**: Change `JWT_SECRET` to a strong, random string in production!

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# Rebuild containers
docker-compose up --build

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

## 🎯 Features in Detail

### Mood Streak System
- Tracks consecutive days of completing challenges
- Resets if a day is missed
- Displayed prominently in the UI

### Challenge History
- View all completed challenges
- Filtered by date (most recent first)
- Shows mood and challenge text

### Responsive Design
- Mobile-friendly interface
- Modern gradient backgrounds
- Smooth animations and transitions

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the connection string in `.env`
- For Docker, ensure the mongo service is up

### Port Already in Use
- Change ports in `docker-compose.yml` or `.env`
- Kill processes using the ports:
  ```bash
  # macOS/Linux
  lsof -ti:3000 | xargs kill
  lsof -ti:5000 | xargs kill
  ```

### Frontend Can't Connect to Backend
- Check that backend is running on port 5001 (5000 is often used by AirPlay on Mac)
- Verify CORS is enabled in backend
- Check API URL in frontend code (should be `http://localhost:5001`)
- If you see "403 Forbidden" from AirTunes, port 5000 is blocked - use 5001 instead

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, please open an issue in the repository.

---

**Made with ❤️ for better mental well-being**

