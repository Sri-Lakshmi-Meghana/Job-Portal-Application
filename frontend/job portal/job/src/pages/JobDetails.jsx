
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './JobDetails.css';

function JobDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get the selected job from Jobs.jsx
  const job = location.state?.job;

  // If no job is selected
  if (!job) {
    return (
      <>
        <Navbar />

        <div className="job-details-container">
          <div className="job-details-card">
            <h2>No job selected</h2>

            <button onClick={() => navigate('/jobs')}>
              Back to Jobs
            </button>
          </div>
        </div>
      </>
    );
  }

  // Convert skills into an array if needed
  const skills = Array.isArray(job.skills)
    ? job.skills
    : job.skills
      ? job.skills.split(',').map((skill) => skill.trim())
      : [];

  return (
    <>
      <Navbar />

      <div className="job-details-container">
        <div className="job-details-card">

          {/* Job Information */}
          <h1>{job.title}</h1>

          <h3>{job.company}</h3>

          <p>
            <strong>Location:</strong> {job.location}
          </p>

          <p>
            <strong>Experience:</strong> {job.experience || 'Not specified'}
          </p>

          <p>
            <strong>Salary:</strong> {job.salary || 'Not specified'}
          </p>

          {/* Job Description */}
          <h2>Job Description</h2>

          <p>{job.description || 'No description available.'}</p>

          {/* Required Skills */}
          <h2>Required Skills</h2>

          {skills.length > 0 ? (
            <ul>
              {skills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          ) : (
            <p>No skills specified.</p>
          )}

          {/* Responsibilities */}
          <h2>Responsibilities</h2>

          <p>Responsibilities will be shared by the company.</p>

          {/* Buttons */}
          <button
            onClick={() => {
              const isLoggedIn =
                localStorage.getItem('isLoggedIn') === 'true';

              if (isLoggedIn) {
                navigate('/apply', { state: { job } });
              } else {
                navigate('/login', {
                  state: {
                    from: '/apply',
                    job: job
                  }
                });
              }
            }}
          >
            Apply Now
          </button>

          <button
            className="back-button"
            onClick={() => navigate('/jobs')}
          >
            Back to Jobs
          </button>

        </div>
      </div>
    </>
  );
}

export default JobDetails;
