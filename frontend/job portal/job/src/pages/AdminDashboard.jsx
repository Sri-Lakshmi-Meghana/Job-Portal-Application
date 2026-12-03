
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all applications and jobs from backend
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const [applicationResponse, jobResponse] = await Promise.all([
          api.get('/applications'),
          api.get('/jobs')
        ]);

        const formattedApplications = applicationResponse.data.map(
          (application) => {
            const job = jobResponse.data.find(
              (job) => job.id === application.jobId
            );

            return {
              ...application,
              jobTitle: job ? job.title : 'Job no longer available',
              company: job ? job.company : 'Not available',
              location: job ? job.location : 'Not available'
            };
          }
        );

        setApplications(formattedApplications);

      } catch (error) {
        console.error('Error fetching applications:', error);
        setError('Unable to load applications. Please check the backend.');
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Update application status in backend
  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/applications/${id}/status`, newStatus, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      setApplications((previousApplications) =>
        previousApplications.map((application) =>
          application.id === id
            ? { ...application, status: newStatus }
            : application
        )
      );

      alert('Application status updated successfully!');

    } catch (error) {
      console.error('Status update error:', error);
      alert('Unable to update application status. Please try again.');
    }
  };

  return (
    <>
      <Navbar />

      <div className="admin-container">
        <h1>Admin Dashboard</h1>
        <p>Manage job applications and update their status.</p>

        <h2>Total Applications: {applications.length}</h2>

        {loading && <p>Loading applications...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          applications.length === 0 ? (
            <h3>No applications received yet.</h3>
          ) : (
            <div className="admin-applications">
              {applications.map((application) => (
                <div className="admin-card" key={application.id}>
                  <h3>{application.jobTitle}</h3>

                  <p>Company: {application.company}</p>

                  <p>Location: {application.location}</p>

                  <p>
                    Applicant Name: {application.applicantName || 'Not available'}
                  </p>

                  <p>
                    Applicant Email: {application.applicantEmail || 'Not available'}
                  </p>

                  <p>Skills: {application.skills}</p>

                  <p>Applied Date: {application.appliedDate}</p>

                  <p>
                    Current Status: {application.status || 'Applied'}
                  </p>

                  <label>Update Application Status:</label>

                  <select
                    value={application.status || 'Applied'}
                    onChange={(e) =>
                      handleStatusChange(
                        application.id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Applied">Applied</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </>
  );
}

export default AdminDashboard;
