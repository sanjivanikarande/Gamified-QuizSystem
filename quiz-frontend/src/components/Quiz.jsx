import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [incorrectAnswers, setIncorrectAnswers] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingQuestionId, setEditingQuestionId] = useState(null);

  const [editForm, setEditForm] = useState({
    questionText: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    category: '',
  });

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'Admin';

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await axios.get('http://localhost:5050/api/questions');
      setQuestions(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load questions.');
      setLoading(false);
    }
  };

  const handleAnswerSelect = (option) => {
    setSelectedAnswer(option);
  };

  const handleEditClick = (question) => {
    setEditingQuestionId(question._id);

    setEditForm({
      questionText: question.questionText,
      options: [...question.options],
      correctAnswer: question.correctAnswer,
      category: question.category || 'General',
    });
  };

  const handleEditSave = async () => {
    try {
      const response = await axios.put(
        `http://localhost:5050/api/questions/update/${editingQuestionId}`,
        editForm
      );

      setQuestions((prevQuestions) =>
        prevQuestions.map((q) =>
          q._id === editingQuestionId ? response.data : q
        )
      );

      setEditingQuestionId(null);
    } catch (err) {
      alert('Failed to update question.');
    }
  };

  const handleDeleteQuestion = async (id) => {
    if (!window.confirm('Delete this question?')) return;

    try {
      await axios.delete(`http://localhost:5050/api/questions/delete/${id}`);

      const updatedQuestions = questions.filter((q) => q._id !== id);

      setQuestions(updatedQuestions);

      if (updatedQuestions.length === 0) {
        setCurrentQuestionIndex(0);
        return;
      }

      if (currentQuestionIndex >= updatedQuestions.length) {
        setCurrentQuestionIndex(updatedQuestions.length - 1);
      }
    } catch (err) {
      alert('Failed to delete question.');
    }
  };

  const handleNextQuestion = async () => {
    const currentQuestion = questions[currentQuestionIndex];

    let isCorrect = false;

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 10);
      setCorrectAnswers((prev) => prev + 1);
      isCorrect = true;
    } else {
      setIncorrectAnswers((prev) => prev + 1);
    }

    const nextQuestionIndex = currentQuestionIndex + 1;

    if (nextQuestionIndex < questions.length) {
      setCurrentQuestionIndex(nextQuestionIndex);
      setSelectedAnswer('');
    } else {
      setShowScore(true);

      try {
        await axios.post('http://localhost:5050/api/scores', {
          user: user?.id,
          score: score + (isCorrect ? 10 : 0),
          correctAnswers: correctAnswers + (isCorrect ? 1 : 0),
          incorrectAnswers: incorrectAnswers + (isCorrect ? 0 : 1),
        });
      } catch (err) {
        console.error('Error saving score:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        Loading questions...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5 text-center text-danger">
        {error}
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="container mt-5 text-center">
        No questions available.
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card p-4 shadow-sm"
        style={{ width: '100%', maxWidth: '700px' }}
      >
        {showScore ? (
          <div className="text-center">
            <h3>Quiz Completed! 🎉</h3>

            <p className="fs-4 mt-3">
              Your Score: <strong>{score}</strong>
            </p>

            <p className="text-success">
              Correct Answers: {correctAnswers}
            </p>

            <p className="text-danger">
              Incorrect Answers: {incorrectAnswers}
            </p>

            <button
              className="btn btn-primary mt-3 w-100"
              onClick={() => navigate('/leaderboard')}
            >
              View Leaderboard
            </button>
          </div>
        ) : (
          <div>
            <span className="badge bg-secondary mb-3">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>

            {editingQuestionId === currentQuestion._id ? (
              <div className="mb-4">
                <input
                  type="text"
                  className="form-control mb-3"
                  value={editForm.questionText}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      questionText: e.target.value,
                    })
                  }
                />

                {editForm.options.map((option, index) => (
                  <input
                    key={index}
                    type="text"
                    className="form-control mb-2"
                    value={option}
                    onChange={(e) => {
                      const updatedOptions = [...editForm.options];
                      updatedOptions[index] = e.target.value;

                      setEditForm({
                        ...editForm,
                        options: updatedOptions,
                      });
                    }}
                  />
                ))}

                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Correct Answer"
                  value={editForm.correctAnswer}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      correctAnswer: e.target.value,
                    })
                  }
                />

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-success"
                    onClick={handleEditSave}
                  >
                    Save
                  </button>

                  <button
                    className="btn btn-secondary"
                    onClick={() => setEditingQuestionId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <h4 className="mb-0 text-start">
                    {currentQuestion.questionText}
                  </h4>

                  {isAdmin && (
                    <div className="d-flex gap-2 ms-3">
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() =>
                          handleEditClick(currentQuestion)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleDeleteQuestion(currentQuestion._id)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>

                <div className="d-grid gap-3">
                  {currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      className={`btn ${
                        selectedAnswer === option
                          ? 'btn-success text-white'
                          : 'btn-outline-primary'
                      }`}
                      onClick={() => handleAnswerSelect(option)}
                      style={{
                        textAlign: 'left',
                        padding: '12px 20px',
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <button
                  className="btn btn-success w-100 mt-4 py-2"
                  disabled={!selectedAnswer}
                  onClick={handleNextQuestion}
                >
                  {currentQuestionIndex + 1 === questions.length
                    ? 'Submit'
                    : 'Next'}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;