
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch applications, jobs and applicant resume details
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const [applicationResponse, jobResponse] = await Promise.all([
          api.get('/applications'),
          api.get('/jobs')
        ]);

        const formattedApplications = await Promise.all(
          applicationResponse.data.map(async (application) => {
            const job = jobResponse.data.find(
              (job) => String(job.id) === String(application.jobId)
            );

            let resumePath = '';
            let resumeFileName = '';

            try {
              const profileResponse = await api.get(
                `/profile/applicant/${application.userId}`
              );

              resumePath = profileResponse.data.resumePath || '';
              resumeFileName =
                profileResponse.data.resumeFileName || 'Applicant Resume';

            } catch (profileError) {
              console.error(
                `Unable to fetch profile for user ${application.userId}:`,
                profileError
              );
            }

            return {
              ...application,
              jobTitle: job ? job.title : 'Job no longer available',
              company: job ? job.company : 'Not available',
              location: job ? job.location : 'Not available',
              resumePath,
              resumeFileName
            };
          })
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

  // Securely view or download applicant resume
  const handleResume = async (userId, fileName, action) => {
    let newWindow = null;

    try {
      if (action === 'view') {
        newWindow = window.open('', '_blank');

        if (!newWindow) {
          alert('Please allow pop-ups to view the resume.');
          return;
        }

        newWindow.opener = null;
      }

      const response = await api.get(`/resumes/${userId}`, {
        responseType: 'blob'
      });

      const fileURL = URL.createObjectURL(response.data);

      if (action === 'view') {
        newWindow.location.href = fileURL;
      } else {
        const link = document.createElement('a');
        link.href = fileURL;
        link.download = fileName || 'Applicant-Resume';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      setTimeout(() => URL.revokeObjectURL(fileURL), 60000);

    } catch (error) {
      if (newWindow) {
        newWindow.close();
      }

      console.error('Resume access error:', error);
      alert('Unable to access this resume. Please try again.');
    }
  };

  // Update application status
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

                  <div className="applicant-details">
                    <p>
                      <strong>Company:</strong> {application.company}
                    </p>

                    <p>
                      <strong>Location:</strong> {application.location}
                    </p>

                    <p>
                      <strong>Full Name:</strong>{' '}
                      {application.applicantName || 'Not available'}
                    </p>

                    <p>
                      <strong>Email:</strong>{' '}
                      {application.applicantEmail || 'Not available'}
                    </p>

                    <p>
                      <strong>Phone Number:</strong>{' '}
                      {application.applicantPhone || 'Not available'}
                    </p>

                    <p>
                      <strong>Skills:</strong>{' '}
                      {application.skills || 'Not available'}
                    </p>

                    <p>
                      <strong>Applied:</strong>{' '}
                      {application.appliedDate || 'Not available'}
                    </p>
                  </div>

                  <hr />

                  <h4>Applicant Resume</h4>

                  {application.resumePath ? (
                    <div className="resume-section">
                      <p>{application.resumeFileName}</p>

                      <div className="resume-actions">
                        <button
                          type="button"
                          className="view-resume-btn"
                          onClick={() =>
                            handleResume(
                              application.userId,
                              application.resumeFileName,
                              'view'
                            )
                          }
                        >
                          View Resume
                        </button>

                        <button
                          type="button"
                          className="download-resume-btn"
                          onClick={() =>
                            handleResume(
                              application.userId,
                              application.resumeFileName,
                              'download'
                            )
                          }
                        >
                          Download Resume
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p>Resume not uploaded by this applicant.</p>
                  )}

                  <hr />

                  <p>
                    <strong>Current Status:</strong>{' '}
                    {application.status || 'Applied'}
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
