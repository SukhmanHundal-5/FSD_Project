# Quick Start Guide 🚀

## Option 1: Docker (Easiest)

```bash
# Navigate to project directory
cd MoodSpark

# Start all services
docker-compose up --build

# Wait for services to start, then open:
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

## Option 2: Local Development

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/moodspark
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
EOF

# Make sure MongoDB is running, then:
npm start
```

### Frontend Setup

```bash
# In a new terminal
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## First Steps

1. **Register a new account** at http://localhost:3000
2. **Select your mood** and get a challenge
3. **Complete challenges** to build your streak!
4. **View your history** to see all completed challenges

## Testing with Postman

See `POSTMAN_COLLECTION.md` for detailed API testing instructions.

## Troubleshooting

- **MongoDB not connecting?** Make sure MongoDB is running on port 27017
- **Port already in use?** Change ports in `.env` or `docker-compose.yml`
- **Frontend can't reach backend?** Check that backend is running on port 5000

For more details, see `README.md`


