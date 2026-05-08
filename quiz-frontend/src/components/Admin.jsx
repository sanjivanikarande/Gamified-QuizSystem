import React, { useState } from 'react';
import axios from 'axios';

const Admin = () => {
  const [questionText, setQuestionText] = useState('');
  const [option1, setOption1] = useState('');
  const [option2, setOption2] = useState('');
  const [option3, setOption3] = useState('');
  const [option4, setOption4] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [message, setMessage] = useState('');

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    const options = [option1, option2, option3, option4];

    try {
      await axios.post('http://localhost:5050/api/questions/add', {
        questionText,
        options,
        correctAnswer
      });
      
      setMessage('Question added successfully!');
      
      // Form reset karne
      setQuestionText('');
      setOption1('');
      setOption2('');
      setOption3('');
      setOption4('');
      setCorrectAnswer('');
    } catch (error) {
      setMessage('Failed to add question. Please try again.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 className="text-center mb-4 text-primary">Admin Panel</h2>
        {message && <div className="alert alert-info">{message}</div>}
        
        <form onSubmit={handleAddQuestion}>
          <div className="mb-3">
            <label className="form-label">Question Text</label>
            <input 
              type="text" 
              className="form-control" 
              value={questionText} 
              onChange={(e) => setQuestionText(e.target.value)} 
              required 
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Options</label>
            <input 
              type="text" 
              className="form-control mb-2" 
              placeholder="Option 1" 
              value={option1} 
              onChange={(e) => setOption1(e.target.value)} 
              required 
            />
            <input 
              type="text" 
              className="form-control mb-2" 
              placeholder="Option 2" 
              value={option2} 
              onChange={(e) => setOption2(e.target.value)} 
              required 
            />
            <input 
              type="text" 
              className="form-control mb-2" 
              placeholder="Option 3" 
              value={option3} 
              onChange={(e) => setOption3(e.target.value)} 
              required 
            />
            <input 
              type="text" 
              className="form-control mb-2" 
              placeholder="Option 4" 
              value={option4} 
              onChange={(e) => setOption4(e.target.value)} 
              required 
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Correct Answer</label>
            <select 
              className="form-select" 
              value={correctAnswer} 
              onChange={(e) => setCorrectAnswer(e.target.value)} 
              required
            >
              <option value="">Select Correct Answer</option>
              {option1 && <option value={option1}>{option1}</option>}
              {option2 && <option value={option2}>{option2}</option>}
              {option3 && <option value={option3}>{option3}</option>}
              {option4 && <option value={option4}>{option4}</option>}
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-100">Add Question</button>
        </form>
      </div>
    </div>
  );
};

export default Admin;