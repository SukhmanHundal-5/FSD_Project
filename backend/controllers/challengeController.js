const Challenge = require('../models/Challenge');
const User = require('../models/User');

// Get random challenge for a mood
exports.getChallenge = async (req, res) => {
  try {
    const { mood } = req.body;

    if (!mood) {
      return res.status(400).json({ message: 'Please provide a mood' });
    }

    // Validate mood
    const validMoods = ['happy', 'sad', 'angry', 'bored', 'anxious', 'excited', 'calm', 'tired'];
    if (!validMoods.includes(mood.toLowerCase())) {
      return res.status(400).json({ message: 'Invalid mood. Valid moods: ' + validMoods.join(', ') });
    }

    // Get random challenge for the mood
    const challenges = await Challenge.find({ mood: mood.toLowerCase() });
    
    if (challenges.length === 0) {
      return res.status(404).json({ message: 'No challenges found for this mood' });
    }

    // Select random challenge
    const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];

    res.json({
      message: 'Challenge retrieved successfully',
      challenge: randomChallenge
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Complete challenge
exports.completeChallenge = async (req, res) => {
  try {
    const { mood, challenge } = req.body;
    const userId = req.user._id;

    if (!mood || !challenge) {
      return res.status(400).json({ message: 'Please provide mood and challenge' });
    }

    // Get user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Add challenge to history
    user.challengesDone.push({
      mood,
      challenge,
      date: new Date()
    });

    // Update mood streak
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastDate = user.lastChallengeDate ? new Date(user.lastChallengeDate) : null;
    if (lastDate) {
      lastDate.setHours(0, 0, 0, 0);
    }

    const daysDiff = lastDate ? Math.floor((today - lastDate) / (1000 * 60 * 60 * 24)) : null;

    if (!lastDate || daysDiff === 1) {
      // Consecutive day
      user.moodStreak = (user.moodStreak || 0) + 1;
    } else if (daysDiff > 1) {
      // Streak broken
      user.moodStreak = 1;
    } else if (daysDiff === 0) {
      // Same day, don't increment streak
    } else {
      // First challenge
      user.moodStreak = 1;
    }

    user.lastChallengeDate = today;
    await user.save();

    res.json({
      message: 'Challenge completed successfully',
      moodStreak: user.moodStreak,
      totalChallenges: user.challengesDone.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user history
exports.getHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).select('challengesDone moodStreak');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'History retrieved successfully',
      history: user.challengesDone.reverse(), // Most recent first
      moodStreak: user.moodStreak
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


