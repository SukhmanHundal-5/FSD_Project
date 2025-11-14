const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema({
  mood: {
    type: String,
    required: [true, 'Mood is required'],
    enum: ['happy', 'sad', 'angry', 'bored', 'anxious', 'excited', 'calm', 'tired']
  },
  text: {
    type: String,
    required: [true, 'Challenge text is required'],
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Challenge', challengeSchema);


