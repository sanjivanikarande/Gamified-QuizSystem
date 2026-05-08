import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
    const [questions, setQuestions] = useState([]);
    const [formData, setFormData] = useState({
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: '',
        category: 'General'
    });

    useEffect(() => {
        fetchQuestions();
    }, []);

    // Fetch all questions from the backend
    const fetchQuestions = async () => {
        try {
            const response = await axios.get('http://localhost:5050/api/questions');
            setQuestions(response.data);
        } catch (error) {
            console.error('Error loading questions:', error);
        }
    };

    // Handle adding a new question
    const handleAddQuestion = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5050/api/questions/add', formData);
            alert('Question added successfully!');
            fetchQuestions();
            setFormData({
                questionText: '',
                options: ['', '', '', ''],
                correctAnswer: '',
                category: 'General'
            });
        } catch (error) {
            console.error('Error adding question:', error);
        }
    };

    // Handle deleting a question
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this question?')) {
            try {
                await axios.delete(`http://localhost:5050/api/questions/delete/${id}`);
                alert('Question deleted successfully.');
                fetchQuestions();
            } catch (error) {
                console.error('Error deleting question:', error);
            }
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Admin Dashboard - Question Management</h2>

            {/* Form to add a new question */}
            <form onSubmit={handleAddQuestion} className="p-4 border rounded mb-5 shadow-sm bg-light">
                <h4>Add New Question</h4>
                
                <div className="mb-3">
                    <label className="form-label">Question Text:</label>
                    <input
                        type="text"
                        className="form-control"
                        value={formData.questionText}
                        onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Category:</label>
                    <input
                        type="text"
                        className="form-control"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Options:</label>
                    {formData.options.map((opt, index) => (
                        <input
                            key={index}
                            type="text"
                            className="form-control mb-2"
                            placeholder={`Option ${index + 1}`}
                            value={opt}
                            onChange={(e) => {
                                const newOptions = [...formData.options];
                                newOptions[index] = e.target.value;
                                setFormData({ ...formData, options: newOptions });
                            }}
                            required
                        />
                    ))}
                </div>

                <div className="mb-3">
                    <label className="form-label">Correct Answer:</label>
                    <input
                        type="text"
                        className="form-control"
                        value={formData.correctAnswer}
                        onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-success">Add Question</button>
            </form>

            {/* List of available questions */}
            <h4>Available Questions:</h4>
            <ul className="list-group">
                {questions.map((q) => (
                    <li key={q._id} className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                            <strong>{q.questionText}</strong>
                            <br />
                            <small className="text-muted">Category: {q.category} | Answer: {q.correctAnswer}</small>
                        </div>
                        <button 
                            className="btn btn-danger btn-sm" 
                            onClick={() => handleDelete(q._id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminDashboard;