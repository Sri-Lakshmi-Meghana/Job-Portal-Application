
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './Apply.css';

function Apply() {
  const location = useLocation();
  const navigate = useNavigate();

  const job = location.state?.job;

  const [skills, setSkills] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (skills.trim() === '') {
      alert('Please enter your skills before submitting the application!');
      return;
    }

    // Get logged-in user details
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user || !user.id) {
      alert('Please login before applying!');
      navigate('/login');
      return;
    }

    try {
      // Send application to Spring Boot
      const response = await api.post('/applications', {
        userId: user.id,
        jobId: job.id,
        skills: skills
      });

      alert(response.data.message || 'Application submitted successfully!');

      setSubmitted(true);

    } catch (error) {
      console.error('Application error:', error);

      if (error.response) {
        alert('Application failed. Please try again.');
      } else {
        alert('Cannot connect to the backend. Please check whether Spring Boot is running.');
      }
    }
  };

  return (
    <>
      <Navbar />

      <div className="apply-container">
        <h1>Job Application Form</h1>

        {job ? (
          <div className="selected-job">
            <h2>{job.title}</h2>
            <p>Company: {job.company}</p>
            <p>Location: {job.location}</p>
          </div>
        ) : (
          <p>No job selected. Please select a job first.</p>
        )}

        {submitted ? (
          <div className="success-message">
            <h2>Application Submitted Successfully!</h2>
            <p>
              Thank you for applying. Your application has been received.
            </p>

            <button onClick={() => navigate('/jobs')}>
              Explore More Jobs
            </button>
          </div>
        ) : (
          job && (
            <form className="apply-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Enter your full name"
                required
              />

              <input
                type="email"
                placeholder="Enter your email"
                required
              />

              <input
                type="tel"
                placeholder="Enter your phone number"
                required
              />

              <textarea
                placeholder="Tell us about your skills"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                required
              />

              <button type="submit">
                Submit Application
              </button>
            </form>
          )
        )}
      </div>
    </>
  );
}

export default Apply;
