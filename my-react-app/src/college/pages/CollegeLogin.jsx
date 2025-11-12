import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useCollegeAuth } from '../context/CollegeAuthContext';
import { FaUniversity, FaLock, FaEnvelope } from 'react-icons/fa'; // icons for styling
// import '/pages/LoginPage.css';


const CollegeLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useCollegeAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:3001/api/collegeAdmin/login', { email, password });
      const { token, data } = response.data; // expect { token, data: college }
      login(token, data);
      navigate('/college/collegeAdmin/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-modal">
      <div className="login-container-verify">
        {/* Left side */}
        <div className="login-left">
          <div className="logo-section">
            <div className="logo-icon">
              <FaUniversity />
            </div>
            <h1>College Portal</h1>
          </div>
          <p>Welcome to your college admin dashboard. Log in to manage data, view analytics, and more.</p>
          <h3>Stay Connected</h3>
          <p className="description">Access the college system securely anytime, anywhere.</p>
        </div>

        {/* Right side */}
        <div className="login-right">
          <button className="close-btn" onClick={() => navigate('/')}>✕</button>
          <div className="login-header">
            <div className="login-icon"><FaLock /></div>
            <div>
              <h2>College Login</h2>
              <p className="form-subtitle">Enter your credentials to access your dashboard</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <span className="error-text">{error}</span>}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CollegeLogin;
