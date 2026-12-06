
import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './Jobs.css';

// Professional job responsibilities
const getResponsibilities = (job) => {
  const title = (job.title || '').toLowerCase();
  const company = (job.company || '').toLowerCase();

  // Java Developer
  if (title.includes('java')) {
    return [
      'Design, develop, test, and maintain Java-based applications.',
      'Develop RESTful APIs using Java and Spring Boot.',
      'Work with MySQL databases, write SQL queries, and manage data.',
      'Debug applications, identify technical issues, and implement solutions.',
      'Write clean, reusable, and maintainable code following coding standards.',
      'Collaborate with developers, testers, and project teams to deliver software solutions.',
      'Participate in code reviews, testing, and application improvements.'
    ];
  }

  // AI Engineer
  if (title.includes('ai') || title.includes('machine learning')) {
    return [
      'Develop and implement AI-powered software applications.',
      'Work with machine learning algorithms and AI models.',
      'Integrate AI services and APIs into application workflows.',
      'Prepare, process, and analyze datasets for AI solutions.',
      'Evaluate model performance and improve accuracy.',
      'Collaborate with software engineers to integrate AI features.',
      'Research emerging AI technologies and contribute to innovation.'
    ];
  }

  // Full Stack Developer
  if (title.includes('full stack') || title.includes('fullstack')) {
    return [
      'Design and develop responsive web applications.',
      'Build interactive user interfaces using React.js, HTML, CSS, and JavaScript.',
      'Develop backend services and REST APIs using Java and Spring Boot.',
      'Integrate frontend components with backend services.',
      'Work with relational databases such as MySQL.',
      'Perform application testing, debugging, and performance improvements.',
      'Collaborate with UI/UX designers and development teams.'
    ];
  }

  // Data Engineer
  if (title.includes('data engineer')) {
    return [
      'Design, develop, and maintain scalable data pipelines.',
      'Collect, clean, transform, and process structured and unstructured data.',
      'Write optimized SQL queries for data processing.',
      'Work with databases and data integration technologies.',
      'Monitor data quality and resolve data processing issues.',
      'Collaborate with analysts and engineering teams to support data requirements.',
      'Document data workflows and maintain reliable data systems.'
    ];
  }

  // Frontend Developer
  if (title.includes('frontend') || title.includes('front end')) {
    return [
      'Develop responsive and user-friendly web interfaces.',
      'Build reusable UI components using React.js.',
      'Implement web designs using HTML, CSS, and JavaScript.',
      'Integrate frontend applications with REST APIs.',
      'Ensure cross-browser compatibility and mobile responsiveness.',
      'Identify and fix UI issues and improve application performance.',
      'Collaborate with designers and backend developers.'
    ];
  }

  // Backend Developer
  if (title.includes('backend') || title.includes('back end')) {
    return [
      'Develop and maintain server-side application components.',
      'Build RESTful APIs and backend business logic.',
      'Work with databases and optimize SQL queries.',
      'Implement application validation and error handling.',
      'Debug backend issues and improve application performance.',
      'Collaborate with frontend developers and testing teams.',
      'Maintain technical documentation and coding standards.'
    ];
  }

  // Software Engineer
  if (title.includes('software engineer') || title.includes('software developer')) {
    return [
      'Design, develop, test, and maintain software applications.',
      'Write efficient, reusable, and maintainable code.',
      'Analyze requirements and implement technical solutions.',
      'Identify bugs and troubleshoot application issues.',
      'Participate in software development and testing activities.',
      'Collaborate with cross-functional teams to deliver projects.',
      'Continuously improve application quality and performance.'
    ];
  }

  // Company-specific general responsibilities
  if (company.includes('accenture')) {
    return [
      'Contribute to the development and maintenance of enterprise software solutions.',
      'Analyze business requirements and translate them into technical solutions.',
      'Participate in application development, testing, and debugging.',
      'Work with project teams to deliver quality software.',
      'Follow development standards and project documentation practices.'
    ];
  }

  if (company.includes('microsoft')) {
    return [
      'Contribute to the design and development of scalable software solutions.',
      'Write reliable code and participate in software testing.',
      'Work with engineering teams to solve technical challenges.',
      'Improve application performance, reliability, and user experience.',
      'Follow software engineering best practices.'
    ];
  }

  if (company.includes('tcs')) {
    return [
      'Develop and maintain software applications based on project requirements.',
      'Participate in requirement analysis and application development.',
      'Perform unit testing and resolve software defects.',
      'Work with databases and application integration services.',
      'Collaborate with project teams to deliver solutions on schedule.'
    ];
  }

  if (company.includes('amazon')) {
    return [
      'Develop and maintain scalable technology solutions.',
      'Analyze technical requirements and implement software features.',
      'Write efficient code and troubleshoot application issues.',
      'Participate in testing and performance optimization.',
      'Collaborate with engineering teams to improve product quality.'
    ];
  }

  if (company.includes('infosys')) {
    return [
      'Develop and support software applications based on client requirements.',
      'Participate in coding, testing, and debugging activities.',
      'Work with databases and application development technologies.',
      'Analyze technical issues and implement appropriate solutions.',
      'Collaborate with project teams and maintain technical documentation.'
    ];
  }

  if (company.includes('oracle')) {
    return [
      'Develop and maintain enterprise software applications.',
      'Work with databases and application development technologies.',
      'Write and optimize code to meet technical requirements.',
      'Troubleshoot application issues and improve system performance.',
      'Collaborate with engineering teams on software delivery.'
    ];
  }

  if (company.includes('7seas')) {
    return [
      'Contribute to the development of interactive software applications.',
      'Implement application features based on project requirements.',
      'Test and debug software to ensure quality and reliability.',
      'Work with development teams to improve application functionality.',
      'Maintain code quality and technical documentation.'
    ];
  }

  return [
    'Develop and maintain software applications based on business requirements.',
    'Write clean, reusable, and maintainable code.',
    'Participate in application testing and debugging.',
    'Identify technical issues and implement effective solutions.',
    'Collaborate with team members to deliver quality software.',
    'Maintain technical documentation and follow development standards.'
  ];
};

function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const homeJobTitle = location.state?.jobTitle || '';
  const homeLocation = location.state?.location || '';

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
          responsibilities: getResponsibilities(job)
        }));

        setJobs(formattedJobs);

      } catch (error) {
        console.error('Error fetching jobs:', error);
        setError(
          'Unable to load jobs. Please check whether the backend is running.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Handle Apply Now
  const handleApply = (job) => {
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
  };

  // Filter jobs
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
