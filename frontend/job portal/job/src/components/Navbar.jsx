
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('isLoggedIn') === 'true'
  );

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    localStorage.getItem('adminLoggedIn') === 'true'
  );

  const navigate = useNavigate();

  useEffect(() => {
    const updateLoginStatus = () => {
      setIsLoggedIn(
        localStorage.getItem('isLoggedIn') === 'true'
      );

      setIsAdminLoggedIn(
        localStorage.getItem('adminLoggedIn') === 'true'
      );
    };

    window.addEventListener('authChange', updateLoginStatus);

    return () => {
      window.removeEventListener('authChange', updateLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/');
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    setIsAdminLoggedIn(false);
    window.dispatchEvent(new Event('authChange'));
    navigate('/admin-login');
  };

  return (
    <nav className="navbar">
      <h2 className="logo">JobPortal</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Find Jobs</Link>

        {isAdminLoggedIn ? (
          <>
            <Link to="/admin">Admin Dashboard</Link>
            <button onClick={handleAdminLogout}>
              Admin Logout
            </button>
          </>
        ) : isLoggedIn ? (
          <>
            <Link to="/my-applications">My Applications</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="register-btn">
              Register
            </Link>
            <Link to="/admin-login">Admin Login</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
