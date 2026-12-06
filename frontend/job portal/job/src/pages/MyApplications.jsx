
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './MyApplications.css';

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        // Get logged-in user from sessionStorage
        const user = JSON.parse(
          sessionStorage.getItem('user')
        );

        if (!user || !user.id) {
          setError('Please login to view your applications.');
          return;
        }

        // Fetch applications and jobs from backend
        const [applicationResponse, jobResponse] =
          await Promise.all([
            api.get(`/applications/user/${user.id}`),
            api.get('/jobs')
          ]);

        // Match applications with job details
        const formattedApplications =
          applicationResponse.data.map((application) => {
            const job = jobResponse.data.find(
              (job) => job.id === application.jobId
            );

            return {
              ...application,
              jobTitle: job
                ? job.title
                : 'Job no longer available',
              company: job
                ? job.company
                : 'Not available',
              location: job
                ? job.location
                : 'Not available'
            };
          });

        setApplications(formattedApplications);

      } catch (error) {
        console.error('Error fetching applications:', error);
        setError(
          'Unable to load applications. Please check the backend.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Delete application
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (confirmDelete) {
      try {
        await api.delete(`/applications/${id}`);

        setApplications((previousApplications) =>
          previousApplications.filter(
            (application) => application.id !== id
          )
        );

        alert('Application deleted successfully!');

      } catch (error) {
        console.error('Delete error:', error);
        alert('Unable to delete application. Please try again.');
      }
    }
  };

  return (
    <>
      <Navbar />

      <div className="applications-container">
        <h1>My Applications</h1>
        <p>Track all your submitted job applications.</p>

        {loading && <p>Loading applications...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          applications.length === 0 ? (
            <h3>You haven't applied for any jobs yet.</h3>
          ) : (
            <div className="applications-list">
              {applications.map((application) => (
                <div
                  className="application-card"
                  key={application.id}
                >
                  <h2>{application.jobTitle}</h2>

                  <p>Company: {application.company}</p>

                  <p>Location: {application.location}</p>

                  <p>
                    Applied Date: {application.appliedDate}
                  </p>

                  <p>
                    Skills: {application.skills}
                  </p>

                  <p className="application-status">
                    Status: {application.status || 'Applied'}
                  </p>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(application.id)
                    }
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </>
  );
}

export default MyApplications;
