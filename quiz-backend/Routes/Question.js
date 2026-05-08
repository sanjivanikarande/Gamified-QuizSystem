// quiz-backend/routes/questions.js
import express from 'express';

const router = express.Router();

let questions = [
  {
    _id: "1",
    questionText: "What is the size of an int in Java?",
    options: ["2 bytes", "4 bytes", "8 bytes", "16 bytes"],
    correctAnswer: "4 bytes",
    points: 10,
    difficulty: "Easy"
  }
];

// Get all questions
router.get('/', (req, res) => {
  res.json(questions);
});

// Add a new question
router.post('/', (req, res) => {
  const newQuestion = { ...req.body, _id: Date.now().toString() };
  questions.push(newQuestion);
  res.status(201).json(newQuestion);
});

// Update a question
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const index = questions.findIndex(q => q._id === id);
  if (index !== -1) {
    questions[index] = { ...questions[index], ...req.body };
    res.json(questions[index]);
  } else {
    res.status(404).json({ error: 'Question not found' });
  }
});

// Delete a question
router.delete('/:id', (req, res) => {
  questions = questions.filter(q => q._id !== id);
  res.json({ message: 'Question deleted' });
});

export default router;