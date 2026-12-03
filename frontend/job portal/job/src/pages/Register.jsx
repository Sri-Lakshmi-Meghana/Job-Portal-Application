
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './Register.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 8) {
      alert('Password must contain at least 8 characters!');
      return;
    }

    if (password !== confirmPassword) {
      alert('Password and Confirm Password do not match!');
      return;
    }

    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        password
      });

      alert(response.data.message);

      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || 'Registration failed. Please try again.');
      } else {
        alert('Cannot connect to the backend. Please check whether Spring Boot is running.');
      }
    }
  };

  return (
    <>
      <Navbar />

      <div className="register-container">
        <div className="register-card">
          <h2>Create Your Account</h2>

          <form onSubmit={handleSubmit} autoComplete="off">
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="8"
              autoComplete="new-password"
              required
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />

            <button type="submit">Register</button>
          </form>

          <p>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;
