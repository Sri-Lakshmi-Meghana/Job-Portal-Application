
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 8) {
      alert('Password must contain at least 8 characters!');
      return;
    }

    try {
      const response = await api.post('/auth/login', {
        email,
        password
      });

      // Store login status
      localStorage.setItem('isLoggedIn', 'true');

      // Store logged-in user details
      localStorage.setItem('user', JSON.stringify(response.data));

      // Update Navbar login status
      window.dispatchEvent(new Event('authChange'));

      alert(response.data.message);

      // Clear input fields
      setEmail('');
      setPassword('');

      // Redirect to the previously selected job application
      if (location.state?.from === '/apply' && location.state?.job) {
        navigate('/apply', {
          state: { job: location.state.job },
          replace: true
        });
      } else {
        navigate('/');
      }

    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || 'Invalid email or password!');
      } else {
        alert('Cannot connect to the backend. Please check whether Spring Boot is running.');
      }
    }
  };

  return (
    <>
      <Navbar />

      <div className="login-container">
        <div className="login-card">
          <h2>Login to JobPortal</h2>

          <form onSubmit={handleSubmit} autoComplete="off">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="8"
              autoComplete="current-password"
              required
            />

            <button type="submit">Login</button>
          </form>

          <p>
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
