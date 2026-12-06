
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import './Navbar.css';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem('isLoggedIn') === 'true'
  );

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    sessionStorage.getItem('adminLoggedIn') === 'true'
  );

  const [profilePhoto, setProfilePhoto] = useState(
    sessionStorage.getItem('profilePhoto') || ''
  );

  const navigate = useNavigate();

  useEffect(() => {
    const updateLoginStatus = () => {
      setIsLoggedIn(
        sessionStorage.getItem('isLoggedIn') === 'true'
      );

      setIsAdminLoggedIn(
        sessionStorage.getItem('adminLoggedIn') === 'true'
      );

      setProfilePhoto(
        sessionStorage.getItem('profilePhoto') || ''
      );
    };

    window.addEventListener('authChange', updateLoginStatus);

    return () => {
      window.removeEventListener('authChange', updateLoginStatus);
    };
  }, []);

  useEffect(() => {
    const loadProfilePhoto = async () => {
      if (!isLoggedIn) {
        setProfilePhoto('');
        return;
      }

      const user = JSON.parse(
        sessionStorage.getItem('user') || 'null'
      );

      if (!user?.id) return;

      try {
        const response = await api.get(`/profile/${user.id}`);
        const photoPath = response.data.profilePhotoPath;

        if (photoPath) {
          const serverURL = (
            api.defaults.baseURL || 'http://localhost:8080/api'
          ).replace(/\/api\/?$/, '');

          const photoURL = `${serverURL}/uploads/${photoPath.replace(/^\/+/, '')}`;

          setProfilePhoto(photoURL);
          sessionStorage.setItem('profilePhoto', photoURL);
        } else {
          setProfilePhoto('');
          sessionStorage.removeItem('profilePhoto');
        }
      } catch (error) {
        if (error.response?.status !== 404) {
          console.error('Unable to load profile photo:', error);
        }
      }
    };

    loadProfilePhoto();
  }, [isLoggedIn]);

  const handleLogout = () => {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('profilePhoto');
    sessionStorage.removeItem('token');

    setIsLoggedIn(false);
    setProfilePhoto('');

    window.dispatchEvent(new Event('authChange'));
    navigate('/');
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('admin');
    sessionStorage.removeItem('profilePhoto');
    sessionStorage.removeItem('token');

    setIsAdminLoggedIn(false);
    setProfilePhoto('');

    window.dispatchEvent(new Event('authChange'));
    navigate('/admin-login');
  };

  return (
    <nav className="navbar">
      <h2 className="logo">JobPortal</h2>

      <div className="nav-links">

        {isAdminLoggedIn ? (
          <>
            <Link to="/admin">Admin Dashboard</Link>

            <Link to="/manage-jobs">Manage Jobs</Link>

            <Link to="/post-job">Post New Job</Link>

            <button onClick={handleAdminLogout}>
              Admin Logout
            </button>
          </>
        ) : isLoggedIn ? (
          <>
            <Link to="/">Home</Link>
            <Link to="/jobs">Find Jobs</Link>

            <Link to="/my-applications">
              My Applications
            </Link>

            <Link to="/profile" className="profile-icon-link">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt="Profile"
                  className="navbar-profile-photo"
                  onError={() => {
                    setProfilePhoto('');
                    sessionStorage.removeItem('profilePhoto');
                  }}
                />
              ) : (
                <span className="navbar-profile-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21a7 7 0 0 1 14 0" />
                  </svg>
                </span>
              )}
            </Link>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/">Home</Link>
            <Link to="/jobs">Find Jobs</Link>
            <Link to="/login">Login</Link>

            <Link to="/register" className="register-btn">
              Register
            </Link>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
