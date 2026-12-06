
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './Apply.css';

function Apply() {
  const location = useLocation();
  const navigate = useNavigate();

  const job = location.state?.job;

  const user = JSON.parse(
    sessionStorage.getItem('user') || 'null'
  );

  const [phone, setPhone] = useState('');
  const [skills, setSkills] = useState('');
  const [resume, setResume] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!job?.id) {
      setErrorMessage('Please select a job before applying.');
      return;
    }

    if (!user || !user.id || !sessionStorage.getItem('token')) {
      alert('Please login before applying!');
      navigate('/login');
      return;
    }

    if (!phone.trim()) {
      setErrorMessage('Please enter your phone number.');
      return;
    }

    if (!skills.trim()) {
      setErrorMessage('Please enter your skills.');
      return;
    }

    if (!resume) {
      setErrorMessage('Please upload your resume.');
      return;
    }

    const fileName = resume.name.toLowerCase();

    if (!fileName.endsWith('.pdf') && !fileName.endsWith('.docx')) {
      setErrorMessage('Please upload a PDF or DOCX file.');
      return;
    }

    if (resume.size > 5 * 1024 * 1024) {
      setErrorMessage('Resume size must not exceed 5 MB.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      // Step 1: Check whether the user already applied
      const applicationResponse = await api.get(
        `/applications/user/${user.id}`
      );

      const existingApplication = applicationResponse.data.find(
        (application) =>
          String(application.jobId) === String(job.id)
      );

      if (existingApplication) {
        setAlreadyApplied(true);
        return;
      }

      // Step 2: Upload resume
      const formData = new FormData();
      formData.append('file', resume);

      await api.post(
        `/profile/${user.id}/resume`,
        formData
      );

      // Step 3: Submit application
      await api.post('/applications', {
        jobId: job.id,
        applicantPhone: phone.trim(),
        skills: skills.trim()
      });

      setSubmitted(true);

    } catch (error) {
      console.error('Application error:', error);

      const status = error.response?.status;
      const serverMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        '';

      if (
        status === 409 ||
        serverMessage.toLowerCase().includes('already applied')
      ) {
        setAlreadyApplied(true);
      } else {
        setErrorMessage(
          serverMessage || 'Application failed. Please try again.'
        );
      }

    } finally {
      setSubmitting(false);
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

        {/* Duplicate Application Message */}
        {alreadyApplied ? (
          <div className="success-message">
            <h2>Application Already Submitted</h2>

            <p>
              You have already applied for this position.
              You cannot submit another application for the same job.
            </p>

            <p>
              You can track your application status in
              My Applications.
            </p>

            <button onClick={() => navigate('/my-applications')}>
              View My Applications
            </button>
          </div>
        ) : submitted ? (
          <div className="success-message">
            <h2>Application Submitted Successfully!</h2>

            <p>
              Thank you for applying. Your application has been received.
            </p>

            <button onClick={() => navigate('/my-applications')}>
              View My Applications
            </button>
          </div>
        ) : (
          job && (
            <form className="apply-form" onSubmit={handleSubmit}>

              <input
                type="text"
                placeholder="Full Name"
                value={user?.name || ''}
                readOnly
              />

              <input
                type="email"
                placeholder="Email Address"
                value={user?.email || ''}
                readOnly
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

              <textarea
                placeholder="Tell us about your skills"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                required
              />

              <label htmlFor="resume">
                Upload Your Resume (PDF or DOCX)
              </label>

              <input
                id="resume"
                type="file"
                accept=".pdf,.docx"
                onChange={(e) =>
                  setResume(e.target.files[0] || null)
                }
                required
              />

              {resume && (
                <p>Selected Resume: {resume.name}</p>
              )}

              {errorMessage && (
                <p className="application-error">
                  {errorMessage}
                </p>
              )}

              <button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>

            </form>
          )
        )}
      </div>
    </>
  );
}

export default Apply;
