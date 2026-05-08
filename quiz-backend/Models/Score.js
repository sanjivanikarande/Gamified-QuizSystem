const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  score: { 
    type: Number, 
    required: true 
  },
  correctAnswers: { 
    type: Number, 
    required: true 
  },
  incorrectAnswers: { 
    type: Number, 
    required: true 
  },
  completedAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Score', scoreSchema);