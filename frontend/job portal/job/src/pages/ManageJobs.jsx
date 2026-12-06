
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './ManageJobs.css';

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const companyLogos = {
    Accenture: 'https://www.google.com/s2/favicons?domain=accenture.com&sz=128',
    Microsoft: 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
    TCS: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tcs-logo-1.svg',
    Amazon: 'https://www.google.com/s2/favicons?domain=amazon.com&sz=128',
    Infosys: 'https://www.google.com/s2/favicons?domain=infosys.com&sz=128',
    '7Seas Entertainment': 'https://www.google.com/s2/favicons?domain=7seasent.com&sz=128',
    Oracle: 'https://www.google.com/s2/favicons?domain=oracle.com&sz=128',
    'Global IT Solutions': 'https://placehold.co/128x128/2563eb/ffffff?text=GIT'
  };

  // Fetch all jobs
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get('/jobs');
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      setError('Unable to load jobs. Please check the backend.');
    } finally {
      setLoading(false);
    }
  };

  // Delete job
  const handleDeleteJob = async (job) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${job.title} at ${job.company}?`
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/jobs/${job.id}`);

      setJobs((previousJobs) =>
        previousJobs.filter((item) => item.id !== job.id)
      );

      alert('Job deleted successfully!');
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Unable to delete job. Please try again.');
    }
  };

  return (
    <>
      <Navbar />

      <div className="jobs-container manage-jobs-container">
        <h1>Manage Jobs</h1>
        <p>View and manage all posted job opportunities.</p>

        {loading && <p>Loading jobs...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="job-list">
            {jobs.map((job) => (
              <div className="job-card" key={job.id}>
                <div className="company-info">
                  <img
                    src={
                      companyLogos[job.company] ||
                      'https://placehold.co/128x128/2563eb/ffffff?text=JOB'
                    }
                    alt={`${job.company} logo`}
                    className="company-logo"
                  />

                  <h2>{job.title}</h2>
                </div>

                <p>Company: {job.company}</p>
                <p>Location: {job.location}</p>
                <p>
                  Experience: {job.experience || 'Not specified'}
                </p>

                <button
                  className="manage-delete-btn"
                  onClick={() => handleDeleteJob(job)}
                >
                  Delete Job
                </button>
              </div>
            ))}

            {jobs.length === 0 && (
              <p>No jobs available to manage.</p>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default ManageJobs;
