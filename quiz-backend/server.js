const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Models
const User = require('./models/User');
const Score = require('./models/Score');

// Routes
const questionRoutes = require('./Routes/questionRoutes');
app.use('/api/questions', questionRoutes);

// Database connection
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/gamified_quiz')
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.log('Database connection error:', err.message));

// Register
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: role || 'Student',
    });

    await newUser.save();

    res.status(201).json({ message: 'User registered successfully.' });
  } catch (error) {
    console.error('Registration error:', error.message);
    res.status(500).json({
      message: 'Server error during registration.',
      error: error.message,
    });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret_key',
      { expiresIn: '1h' }
    );

    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({
      message: 'Server error during login.',
      error: error.message,
    });
  }
});

// Save Score
app.post('/api/scores', async (req, res) => {
  try {
    const { user, score, correctAnswers, incorrectAnswers } = req.body;

    const newScore = new Score({
      user,
      score,
      correctAnswers,
      incorrectAnswers,
    });

    await newScore.save();

    res.status(201).json({
      message: 'Score saved successfully.',
      newScore,
    });
  } catch (error) {
    console.error('Score save error:', error.message);
    res.status(500).json({
      message: 'Error saving score.',
      error: error.message,
    });
  }
});

// Leaderboard
app.get('/api/scores/leaderboard', async (req, res) => {
  try {
    const scores = await Score.find()
      .populate('user', 'name email')
      .sort({ score: -1 });

    res.status(200).json(scores);
  } catch (error) {
    console.error('Leaderboard error:', error.message);
    res.status(500).json({
      message: 'Error fetching leaderboard.',
      error: error.message,
    });
  }
});

// Reset leaderboard
app.delete('/api/scores/reset', async (req, res) => {
  try {
    await Score.deleteMany({});

    res.status(200).json({
      message: 'Leaderboard reset successfully.',
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error resetting leaderboard.',
      error: error.message,
    });
  }
});

// Test route
app.get('/', (req, res) => {
  res.send('Quiz backend is running');
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});