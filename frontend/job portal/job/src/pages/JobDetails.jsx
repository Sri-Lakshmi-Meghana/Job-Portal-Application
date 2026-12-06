
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './JobDetails.css';

function JobDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const job = location.state?.job;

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

  // Convert skills into an array
  const skills = Array.isArray(job.skills)
    ? job.skills
    : job.skills
      ? job.skills.split(',').map(skill => skill.trim())
      : [];

  const description = job.description || '';

  // Extract sections from database description
  const extractSection = (text, start, endMarkers) => {
    const lowerText = text.toLowerCase();
    const startIndex = lowerText.indexOf(start.toLowerCase());

    if (startIndex === -1) return '';

    const contentStart = startIndex + start.length;
    let contentEnd = text.length;

    endMarkers.forEach(marker => {
      const index = lowerText.indexOf(
        marker.toLowerCase(),
        contentStart
      );

      if (index !== -1 && index < contentEnd) {
        contentEnd = index;
      }
    });

    return text.substring(contentStart, contentEnd).trim();
  };

  const overview =
    extractSection(description, 'Job Description:', [
      'Responsibilities:',
      'Required skills:',
      'Eligibility:',
      'Experience:'
    ]) || description;

  const databaseResponsibilities = extractSection(
    description,
    'Responsibilities:',
    ['Required skills:', 'Eligibility:', 'Experience:']
  );

  const eligibility = extractSection(
    description,
    'Eligibility:',
    ['Experience:']
  );

  // Use role-specific responsibilities passed from Jobs.jsx
  const responsibilities = Array.isArray(job.responsibilities)
    ? job.responsibilities
    : databaseResponsibilities
      ? [databaseResponsibilities]
      : [];

  return (
    <>
      <Navbar />

      <div className="job-details-container">
        <div className="job-details-card">

          <h1>{job.title}</h1>
          <h3>{job.company}</h3>

          <hr />

          <p>
            <strong>Location:</strong> {job.location || 'Not specified'}
          </p>

          <p>
            <strong>Experience:</strong> {job.experience || 'Not specified'}
          </p>

          <p>
            <strong>Salary:</strong> {job.salary || 'Not specified'}
          </p>

          <hr />

          <h2>Job Description</h2>
          <p>{overview || 'No description available.'}</p>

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

          <h2>Key Responsibilities</h2>

          {responsibilities.length > 0 ? (
            <ul>
              {responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>Responsibilities are not specified.</p>
          )}

          <h2>Eligibility</h2>
          <p>
            {eligibility || 'Eligibility details are not specified.'}
          </p>

          <div className="job-details-buttons">

            <button
              onClick={() => {
                const isLoggedIn =
                  sessionStorage.getItem('isLoggedIn') === 'true';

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
      </div>
    </>
  );
}

export default JobDetails;
