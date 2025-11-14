const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Challenge = require('./models/Challenge');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/challenge'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'MoodSpark API is running!' });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://mongo:27017/moodspark', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ Connected to MongoDB');
  
  // Seed initial challenges if database is empty
  const challengeCount = await Challenge.countDocuments();
  if (challengeCount === 0) {
    const defaultChallenges = [
      { mood: 'happy', text: 'Call a friend and share something positive that happened today' },
      { mood: 'happy', text: 'Write down 3 things you\'re grateful for' },
      { mood: 'happy', text: 'Do a random act of kindness for someone' },
      { mood: 'happy', text: 'Dance to your favorite upbeat song' },
      { mood: 'happy', text: 'Share a funny meme with someone' },
      { mood: 'sad', text: 'Write in a journal about what\'s making you feel this way' },
      { mood: 'sad', text: 'Listen to calming music and take 10 deep breaths' },
      { mood: 'sad', text: 'Reach out to someone you trust and talk about your feelings' },
      { mood: 'sad', text: 'Watch a comforting movie or TV show' },
      { mood: 'sad', text: 'Take a warm bath or shower' },
      { mood: 'angry', text: 'Go for a 10-minute walk to clear your mind' },
      { mood: 'angry', text: 'Write down your feelings and then tear up the paper' },
      { mood: 'angry', text: 'Do 20 jumping jacks or any physical exercise' },
      { mood: 'angry', text: 'Practice deep breathing for 5 minutes' },
      { mood: 'angry', text: 'Listen to heavy music and let the energy out' },
      { mood: 'bored', text: 'Learn something new on YouTube (a skill, recipe, or fact)' },
      { mood: 'bored', text: 'Start a creative project (draw, write, or craft)' },
      { mood: 'bored', text: 'Organize a small area of your space' },
      { mood: 'bored', text: 'Try a new recipe or cook something you\'ve never made' },
      { mood: 'bored', text: 'Read an article or chapter of a book' },
      { mood: 'anxious', text: 'Practice the 4-7-8 breathing technique (inhale 4, hold 7, exhale 8)' },
      { mood: 'anxious', text: 'Write down your worries and challenge each one with a positive thought' },
      { mood: 'anxious', text: 'Do a 5-minute guided meditation' },
      { mood: 'anxious', text: 'Focus on your 5 senses: name 5 things you see, 4 you hear, 3 you touch, 2 you smell, 1 you taste' },
      { mood: 'anxious', text: 'Take a break and do something that requires focus (puzzle, coloring, etc.)' },
      { mood: 'excited', text: 'Channel your energy into planning something fun' },
      { mood: 'excited', text: 'Share your excitement with someone close to you' },
      { mood: 'excited', text: 'Do something active to release the energy' },
      { mood: 'excited', text: 'Write down your goals and make a plan to achieve them' },
      { mood: 'excited', text: 'Create something that matches your energy level' },
      { mood: 'calm', text: 'Maintain this feeling by doing a mindfulness exercise' },
      { mood: 'calm', text: 'Read a book or listen to an audiobook' },
      { mood: 'calm', text: 'Spend time in nature or look at nature photos' },
      { mood: 'calm', text: 'Practice yoga or gentle stretching' },
      { mood: 'calm', text: 'Write a letter to your future self' },
      { mood: 'tired', text: 'Take a 20-minute power nap if possible' },
      { mood: 'tired', text: 'Do some light stretching to wake up your body' },
      { mood: 'tired', text: 'Drink a glass of water and have a healthy snack' },
      { mood: 'tired', text: 'Step outside for fresh air and sunlight' },
      { mood: 'tired', text: 'Listen to upbeat music to boost your energy' }
    ];
    
    await Challenge.insertMany(defaultChallenges);
    console.log('✅ Seeded default challenges');
  }
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

