import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch {
    user = null;
  }

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Gamified Quiz
        </Link>

        <div className="navbar-nav ms-auto flex-row align-items-center">
          <Link className="nav-link mx-2 text-white" to="/">
            Home
          </Link>

          {user ? (
            <>
              <Link className="nav-link mx-2 text-white" to="/quiz">
                Quiz
              </Link>

              <Link className="nav-link mx-2 text-white" to="/leaderboard">
                Leaderboard
              </Link>

              {user.role === 'Admin' && (
                <Link className="nav-link mx-2 text-white" to="/admin">
                  Admin
                </Link>
              )}

              <button
                className="btn btn-light btn-sm ms-2"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="nav-link mx-2 text-white" to="/login">
                Login
              </Link>

              <Link className="btn btn-light btn-sm ms-2" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;