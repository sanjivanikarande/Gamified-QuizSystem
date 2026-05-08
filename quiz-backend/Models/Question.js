const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: { 
    type: String, 
    required: true 
  },
  options: [{ 
    type: String, 
    required: true 
  }], // [Option A, Option B, Option C, Option D]
  correctAnswer: { 
    type: String, 
    required: true 
  },
  category: { 
    type: String, // Bonnace requirement for different subjects 
    default: 'General' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);