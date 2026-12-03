
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Home.css';

function Home() {
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    navigate('/jobs', {
      state: {
        jobTitle: jobTitle,
        location: location
      }
    });
  };

  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>Find Your Dream Job Today</h1>

        <p>
          Discover thousands of job opportunities
          and build your career with us.
        </p>

        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Job title or keyword"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button type="submit">Search Jobs</button>
        </form>
      </section>

      <section className="features">
        <h2>Why Choose JobPortal?</h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>Find Jobs</h3>
            <p>Explore different job opportunities.</p>
          </div>

          <div className="feature-card">
            <h3>Easy Apply</h3>
            <p>Apply for your dream job easily.</p>
          </div>

          <div className="feature-card">
            <h3>Build Career</h3>
            <p>Take the next step in your career.</p>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;
