import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';

const Home = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'Admin';

  return (
    <div className="home-page">
      <section className="professional-hero">
        <Container>
          <Row className="align-items-center py-5">
            <Col lg={6} className="text-center text-lg-start">
              <span className="hero-label">Online Quiz Platform</span>

              <h1 className="hero-title">
                Build knowledge through interactive quizzes.
              </h1>

              <p className="hero-subtitle">
                A MERN-based gamified quiz system for students to attempt quizzes,
                track performance, and compete through a live leaderboard.
              </p>

              <div className="d-flex gap-3 justify-content-center justify-content-lg-start mt-4 flex-wrap">
                {user ? (
                  <>
                    <Button
                      as={Link}
                      to={isAdmin ? "/admin" : "/quiz"}
                      className="primary-cta"
                    >
                      {isAdmin ? "Go to Admin Panel" : "Start Quiz"}
                    </Button>

                    <Button
                      as={Link}
                      to="/leaderboard"
                      className="secondary-cta"
                    >
                      View Leaderboard
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      as={Link}
                      to="/login"
                      className="primary-cta"
                    >
                      Start Quiz
                    </Button>

                    <Button
                      as={Link}
                      to="/register"
                      className="secondary-cta"
                    >
                      Create Account
                    </Button>
                  </>
                )}
              </div>
            </Col>

            <Col lg={6} className="mt-5 mt-lg-0">
              <Card className="dashboard-preview-card">
                <Card.Body>
                  <div className="preview-header">
                    <div>
                      <h5>Quiz Dashboard</h5>
                      <small>Performance Overview</small>
                    </div>

                    <span className="status-pill">Live</span>
                  </div>

                  <div className="score-preview">
                    <div>
                      <p>Total Score</p>
                      <h2>85%</h2>
                    </div>

                    <div className="score-circle">A+</div>
                  </div>

                  <div className="preview-grid">
                    <div>
                      <strong>24</strong>
                      <span>Questions</span>
                    </div>

                    <div>
                      <strong>18</strong>
                      <span>Correct</span>
                    </div>

                    <div>
                      <strong>06</strong>
                      <span>Incorrect</span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="stats-section">
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <div className="stat-card">
                <h3>Admin</h3>
                <p>Create, update, and delete quiz questions easily.</p>
              </div>
            </Col>

            <Col md={4}>
              <div className="stat-card">
                <h3>Student</h3>
                <p>Attempt quizzes and view instant performance results.</p>
              </div>
            </Col>

            <Col md={4}>
              <div className="stat-card">
                <h3>Leaderboard</h3>
                <p>Compare scores and encourage competitive learning.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="features-section">
        <Container>
          <div className="section-heading">
            <span>Core Features</span>
            <h2>Everything needed for a quiz management system</h2>
          </div>

          <Row className="g-4">
            <Col md={6} lg={3}>
              <Card className="modern-feature-card">
                <Card.Body>
                  <div className="feature-icon">🔐</div>

                  <h5>User Authentication</h5>

                  <p>
                    Secure login and registration with role-based access.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} lg={3}>
              <Card className="modern-feature-card">
                <Card.Body>
                  <div className="feature-icon">📝</div>

                  <h5>Quiz Attempt</h5>

                  <p>
                    Students can answer questions and get scores instantly.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} lg={3}>
              <Card className="modern-feature-card">
                <Card.Body>
                  <div className="feature-icon">⚙️</div>

                  <h5>Admin Control</h5>

                  <p>
                    Admins can add, edit, and delete quiz questions.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} lg={3}>
              <Card className="modern-feature-card">
                <Card.Body>
                  <div className="feature-icon">🏆</div>

                  <h5>Leaderboard</h5>

                  <p>
                    Scores are stored and ranked for all users.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="cta-section">
        <Container>
          <div className="cta-box">
            <h2>Ready to test your knowledge?</h2>

            <p>Login now and start your quiz journey.</p>

            {user ? (
              <Button
                as={Link}
                to={isAdmin ? "/admin" : "/quiz"}
                className="primary-cta"
              >
                {isAdmin ? "Go to Admin Panel" : "Continue Quiz"}
              </Button>
            ) : (
              <Button
                as={Link}
                to="/login"
                className="primary-cta"
              >
                Get Started
              </Button>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;