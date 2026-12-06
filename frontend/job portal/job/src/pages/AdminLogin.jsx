
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import './AdminLogin.css';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post('/auth/login', {
        email,
        password
      });

      const user = response.data;

      // Allow only ADMIN accounts
      if (user.role !== 'ADMIN') {
        alert('Access denied! Admin account required.');
        return;
      }

      // Verify JWT token
      if (!user.token) {
        throw new Error('JWT token was not received from the backend.');
      }

      // Clear previous user session
      sessionStorage.removeItem('user');
      sessionStorage.removeItem('isLoggedIn');
      sessionStorage.removeItem('profilePhoto');

      // Store admin session and JWT token
      sessionStorage.setItem('adminLoggedIn', 'true');
      sessionStorage.setItem('admin', JSON.stringify(user));
      sessionStorage.setItem('token', user.token);

      // Update Navbar
      window.dispatchEvent(new Event('authChange'));

      alert('Admin login successful!');

      setEmail('');
      setPassword('');

      navigate('/admin', { replace: true });

    } catch (error) {
      if (error.response) {
        alert(
          error.response.data.message ||
          'Invalid admin email or password!'
        );
      } else {
        alert(
          error.message ||
          'Cannot connect to backend. Check whether Spring Boot is running.'
        );
      }
    }
  };

  return (
    <div className="admin-login-container">
      <form className="admin-login-form" onSubmit={handleSubmit}>
        <h1>Admin Login</h1>
        <p>Login to manage JobPortal</p>

        <input
          type="email"
          placeholder="Enter Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login as Admin</button>
      </form>
    </div>
  );
}

export default AdminLogin;
