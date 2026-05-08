const express = require('express'); // Added this missing line
const router = express.Router();
const { 
    addQuestion, 
    getQuestions, 
    updateQuestion, 
    deleteQuestion 
} = require('../controllers/questionController');

// 1. Add a new question (POST)
router.post('/add', addQuestion);

// 2. Get all questions (GET)
router.get('/', getQuestions);

// 3. Update a question by ID (PUT)
router.put('/update/:id', updateQuestion);

// 4. Delete a question by ID (DELETE)
router.delete('/delete/:id', deleteQuestion);

module.exports = router;