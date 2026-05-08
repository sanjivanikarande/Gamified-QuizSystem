import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);

  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'Admin';

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5050/api/scores/leaderboard'
      );

      setLeaderboard(response.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  const handleResetLeaderboard = async () => {
    const confirmReset = window.confirm(
      'Are you sure you want to reset leaderboard?'
    );

    if (!confirmReset) return;

    try {
      await axios.delete(
        'http://localhost:5050/api/scores/reset'
      );

      setLeaderboard([]);
    } catch (error) {
      alert('Failed to reset leaderboard.');
    }
  };

  return (
    <div className="container py-5 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold mb-1">Leaderboard</h2>
          <p className="text-muted mb-0">
            Top quiz performers
          </p>
        </div>

        {isAdmin && leaderboard.length > 0 && (
          <button
            className="btn btn-danger"
            onClick={handleResetLeaderboard}
          >
            Reset Leaderboard
          </button>
        )}
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body">
          {leaderboard.length === 0 ? (
            <div className="text-center py-4">
              <h5>No leaderboard data available.</h5>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Score</th>
                    <th>Correct</th>
                    <th>Incorrect</th>
                  </tr>
                </thead>

                <tbody>
                  {leaderboard.map((entry, index) => (
                    <tr key={entry._id}>
                      <td>
                        <strong>{index + 1}</strong>
                      </td>

                      <td>{entry.user?.name || 'Unknown'}</td>

                      <td>{entry.user?.email || 'N/A'}</td>

                      <td>
                        <span className="badge bg-primary px-3 py-2">
                          {entry.score}
                        </span>
                      </td>

                      <td className="text-success fw-semibold">
                        {entry.correctAnswers}
                      </td>

                      <td className="text-danger fw-semibold">
                        {entry.incorrectAnswers}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;