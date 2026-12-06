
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

      const user = response.data;

      // Prevent admin accounts from using normal user login
      if (user.role !== 'USER') {
        alert('Please use the Admin Login page.');
        return;
      }

      // Verify JWT token
      if (!user.token) {
        throw new Error('JWT token was not received from the backend.');
      }

      // Clear previous admin session
      sessionStorage.removeItem('adminLoggedIn');
      sessionStorage.removeItem('admin');

      // Clear previous profile photo
      sessionStorage.removeItem('profilePhoto');

      // Store user session and JWT token
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('user', JSON.stringify(user));
      sessionStorage.setItem('token', user.token);

      // Update Navbar
      window.dispatchEvent(new Event('authChange'));

      alert(user.message || 'Login successful!');

      setEmail('');
      setPassword('');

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
        alert(
          error.response.data.message ||
          'Invalid email or password!'
        );
      } else {
        alert(
          error.message ||
          'Cannot connect to the backend. Please check whether Spring Boot is running.'
        );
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

            <div className="forgot-password-link">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button type="submit">Login</button>
          </form>

          <p>
            Don't have an account?{' '}
            <Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
