
import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './Jobs.css';

function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  // Get search values from Home page
  const homeJobTitle = location.state?.jobTitle || '';
  const homeLocation = location.state?.location || '';

  // Company logos
  const companyLogos = {
    'Accenture': 'https://www.google.com/s2/favicons?domain=accenture.com&sz=128',
    'Microsoft': 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
    'TCS': 'https://commons.wikimedia.org/wiki/Special:FilePath/Tcs-logo-1.svg',
    'Amazon': 'https://www.google.com/s2/favicons?domain=amazon.com&sz=128',
    'Infosys': 'https://www.google.com/s2/favicons?domain=infosys.com&sz=128',
    '7Seas Entertainment': 'https://www.google.com/s2/favicons?domain=7seasent.com&sz=128',
    'Oracle': 'https://www.google.com/s2/favicons?domain=oracle.com&sz=128',
    'Global IT Solutions': 'https://placehold.co/128x128/2563eb/ffffff?text=GIT'
  };

  // Fetch jobs from Spring Boot backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get('/jobs');

        const formattedJobs = response.data.map((job) => ({
          ...job,
          experience: job.experience || 'Not specified',
          logo: companyLogos[job.company] ||
            'https://placehold.co/128x128/2563eb/ffffff?text=JOB',
          skills: job.skills
            ? job.skills.split(',').map((skill) => skill.trim())
            : [],
          responsibilities: []
        }));

        setJobs(formattedJobs);

      } catch (error) {
        console.error('Error fetching jobs:', error);
        setError('Unable to load jobs. Please check whether the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Handle Apply Now button
  const handleApply = (job) => {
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
  };

  // Filter jobs using Home page and Jobs page searches
  const filteredJobs = jobs.filter((job) => {
    const matchesHomeTitle =
      `${job.title} ${job.company}`
        .toLowerCase()
        .includes(homeJobTitle.toLowerCase());

    const matchesHomeLocation =
      job.location
        .toLowerCase()
        .includes(homeLocation.toLowerCase());

    const matchesSearch =
      `${job.title} ${job.location} ${job.company}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesHomeTitle && matchesHomeLocation && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <div className="jobs-container">
        <h1>Find Your Dream Job</h1>
        <p>Explore the latest job opportunities.</p>

        <div className="job-search">
          <input
            type="text"
            placeholder="Search by job title, company or location"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading && <p>Loading jobs...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="job-list">
            {filteredJobs.map((job) => (
              <div className="job-card" key={job.id}>

                <div className="company-info">
                  <img
                    src={job.logo}
                    alt={`${job.company} logo`}
                    className="company-logo"
                  />

                  <Link
                    to="/job-details"
                    state={{ job }}
                    className="job-title-link"
                  >
                    {job.title}
                  </Link>
                </div>

                <p>Company: {job.company}</p>
                <p>Location: {job.location}</p>
                <p>Experience: {job.experience}</p>

                <button onClick={() => handleApply(job)}>
                  Apply Now
                </button>

              </div>
            ))}

            {filteredJobs.length === 0 && (
              <p>No jobs found! Try another search.</p>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default Jobs;
