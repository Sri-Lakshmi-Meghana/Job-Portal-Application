
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './PostJob.css';

function PostJob() {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    skills: '',
    salary: '',
    experience: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);

      await api.post('/jobs', job);

      alert('Job posted successfully!');
      navigate('/admin');

    } catch (error) {
      console.error('Error posting job:', error);
      setError('Unable to post job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="post-job-container">
        <h1>Post a New Job</h1>
        <p>Add a new job opportunity to your Job Portal.</p>

        <form onSubmit={handleSubmit} className="post-job-form">

          <label>Job Title</label>
          <input
            type="text"
            name="title"
            placeholder="Example: Java Developer"
            value={job.title}
            onChange={handleChange}
            required
          />

          <label>Company</label>
          <input
            type="text"
            name="company"
            placeholder="Enter company name"
            value={job.company}
            onChange={handleChange}
            required
          />

          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="Example: Hyderabad"
            value={job.location}
            onChange={handleChange}
            required
          />

          <label>Job Description</label>
          <textarea
            name="description"
            placeholder="Enter job description"
            value={job.description}
            onChange={handleChange}
            rows="5"
            required
          />

          <label>Required Skills</label>
          <input
            type="text"
            name="skills"
            placeholder="Example: Java, Spring Boot, MySQL"
            value={job.skills}
            onChange={handleChange}
            required
          />

          <label>Salary</label>
          <input
            type="text"
            name="salary"
            placeholder="Example: 3-5 LPA"
            value={job.salary}
            onChange={handleChange}
            required
          />

          <label>Experience</label>
          <input
            type="text"
            name="experience"
            placeholder="Example: Fresher"
            value={job.experience}
            onChange={handleChange}
            required
          />

          {error && <p className="post-job-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Posting...' : 'Post Job'}
          </button>

        </form>
      </div>
    </>
  );
}

export default PostJob;
