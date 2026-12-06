
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './Profile.css';

function Profile() {
    const user = JSON.parse(sessionStorage.getItem('user'));

    const [name, setName] = useState(user?.name || '');
    const [email] = useState(user?.email || '');
    const [phone, setPhone] = useState('');
    const [location, setLocation] = useState('');
    const [skills, setSkills] = useState('');

    const [photo, setPhoto] = useState('');
    const [photoFile, setPhotoFile] = useState(null);
    const [hasPhoto, setHasPhoto] = useState(false);

    const [resume, setResume] = useState(null);
    const [resumePath, setResumePath] = useState('');
    const [resumeFileName, setResumeFileName] = useState('');

    const [degree, setDegree] = useState('');
    const [college, setCollege] = useState('');
    const [university, setUniversity] = useState('');
    const [graduationYear, setGraduationYear] = useState('');
    const [cgpa, setCgpa] = useState('');

    const [loading, setLoading] = useState(false);

    const serverURL = (
        api.defaults.baseURL || 'http://localhost:8080/api'
    ).replace(/\/api\/?$/, '');

    const getFileURL = (path) => {
        if (!path) return '';
        return `${serverURL}/uploads/${path.replace(/^\/+/, '')}`;
    };

    // Load saved profile
    useEffect(() => {
        const loadProfile = async () => {
            if (!user?.id) return;

            try {
                const response = await api.get(`/profile/${user.id}`);
                const profile = response.data;

                setName(profile.fullName || user.name || '');
                setPhone(profile.phone || '');
                setLocation(profile.location || '');
                setSkills(profile.skills || '');

                setDegree(profile.degree || '');
                setCollege(profile.college || '');
                setUniversity(profile.university || '');
                setGraduationYear(profile.graduationYear || '');
                setCgpa(profile.cgpa ?? '');

                if (profile.profilePhotoPath) {
                    const photoURL = getFileURL(profile.profilePhotoPath);
                    setPhoto(photoURL);
                    setHasPhoto(true);
                    sessionStorage.setItem('profilePhoto', photoURL);
                } else {
                    setPhoto('');
                    setHasPhoto(false);
                    sessionStorage.removeItem('profilePhoto');
                }

                setResumePath(profile.resumePath || '');
                setResumeFileName(profile.resumeFileName || '');

                window.dispatchEvent(new Event('authChange'));

            } catch (error) {
                if (error.response?.status !== 404) {
                    console.error('Error loading profile:', error);
                }
            }
        };

        loadProfile();
    }, []);

    // Select or edit profile photo
    const handlePhotoChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            e.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Photo must be smaller than 5 MB.');
            e.target.value = '';
            return;
        }

        setPhotoFile(file);
        setPhoto(URL.createObjectURL(file));

        e.target.value = '';
    };

    // Select or edit resume
    const handleResumeChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];

        if (!allowedTypes.includes(file.type)) {
            alert('Please upload a PDF or DOCX file.');
            e.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Resume must be smaller than 5 MB.');
            e.target.value = '';
            return;
        }

        setResume(file);
        e.target.value = '';
    };

    // Save profile and upload files
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user?.id) {
            alert('Please login again.');
            return;
        }

        const profileData = {
            fullName: name,
            phone,
            location,
            degree,
            college,
            university,
            graduationYear: graduationYear
                ? Number(graduationYear)
                : null,
            cgpa: cgpa !== '' ? Number(cgpa) : null,
            skills
        };

        try {
            setLoading(true);

            await api.post(`/profile/${user.id}`, profileData);

            // Save or replace profile photo
            if (photoFile) {
                const formData = new FormData();
                formData.append('file', photoFile);

                const response = await api.post(
                    `/profile/${user.id}/photo`,
                    formData
                );

                const savedPhoto = getFileURL(
                    response.data.profilePhotoPath
                );

                setPhoto(savedPhoto);
                setHasPhoto(true);
                sessionStorage.setItem('profilePhoto', savedPhoto);
                setPhotoFile(null);

                window.dispatchEvent(new Event('authChange'));
            }

            // Save or replace resume
            if (resume) {
                const formData = new FormData();
                formData.append('file', resume);

                const response = await api.post(
                    `/profile/${user.id}/resume`,
                    formData
                );

                setResumePath(response.data.resumePath);
                setResumeFileName(response.data.resumeFileName);
                setResume(null);
            }

            alert('Profile saved successfully!');

        } catch (error) {
            console.error('Error saving profile:', error);

            alert(
                error.response?.data?.message ||
                'Unable to save profile. Please check your backend connection.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <div className="profile-container">

                <div className="profile-header">
                    <h1>My Profile</h1>
                    <p>Manage your personal and professional information.</p>
                </div>

                <form onSubmit={handleSubmit} className="profile-form">

                    {/* Profile Photo */}
                    <section className="profile-section">
                        <h2>Profile Photo</h2>

                        <div className="profile-photo-section">

                            {photo ? (
                                <img
                                    src={photo}
                                    alt="Profile Preview"
                                    className="profile-photo"
                                />
                            ) : (
                                <div className="profile-photo-placeholder">
                                    <span>No Photo</span>
                                </div>
                            )}

                            <label
                                htmlFor="profilePhoto"
                                className="upload-photo-btn"
                            >
                                {hasPhoto || photoFile
                                    ? '✎ Edit Profile Photo'
                                    : '＋ Upload Profile Photo'}
                            </label>

                            <input
                                id="profilePhoto"
                                type="file"
                                accept="image/*"
                                onChange={handlePhotoChange}
                                className="hidden-photo-input"
                            />

                            {photoFile && (
                                <p className="photo-hint">
                                    New photo selected: {photoFile.name}
                                    <br />
                                    Click Save Profile to update.
                                </p>
                            )}

                            <p className="photo-hint">
                                Maximum file size: 5 MB.
                            </p>

                        </div>
                    </section>

                    {/* Personal Details */}
                    <section className="profile-section">
                        <h2>Personal Details</h2>

                        <label>Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                            required
                        />

                        <label>Email Address</label>
                        <input type="email" value={email} disabled />

                        <label>Phone Number</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Enter your phone number"
                        />

                        <label>Location</label>
                        <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="City, State"
                        />
                    </section>

                    {/* Education Details */}
                    <section className="profile-section">
                        <h2>Education Details</h2>

                        <label>Degree</label>
                        <input
                            type="text"
                            value={degree}
                            onChange={(e) => setDegree(e.target.value)}
                            placeholder="B.Tech, B.Sc, M.Tech..."
                        />

                        <label>College Name</label>
                        <input
                            type="text"
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            placeholder="Enter your college name"
                        />

                        <label>University Name</label>
                        <input
                            type="text"
                            value={university}
                            onChange={(e) => setUniversity(e.target.value)}
                            placeholder="Enter your university name"
                        />

                        <label>Graduation Year</label>
                        <input
                            type="number"
                            value={graduationYear}
                            onChange={(e) => setGraduationYear(e.target.value)}
                            placeholder="2026"
                        />

                        <label>CGPA</label>
                        <input
                            type="number"
                            step="0.01"
                            value={cgpa}
                            onChange={(e) => setCgpa(e.target.value)}
                            placeholder="8.05"
                        />
                    </section>

                    {/* Professional Details */}
                    <section className="profile-section">
                        <h2>Professional Details</h2>

                        <label>Technical Skills</label>
                        <textarea
                            value={skills}
                            onChange={(e) => setSkills(e.target.value)}
                            placeholder="Java, Spring Boot, React, SQL..."
                        />
                    </section>

                    {/* Resume */}
                    <section className="profile-section">
                        <h2>Resume</h2>

                        <div className="resume-upload-section">

                            {/* Upload or Edit Resume */}
                            <label
                                htmlFor="resumeUpload"
                                className="upload-resume-btn"
                            >
                                {resumePath || resume
                                    ? '✎ Edit Resume'
                                    : '＋ Upload Resume'}
                            </label>

                            <input
                                id="resumeUpload"
                                type="file"
                                accept=".pdf,.docx"
                                onChange={handleResumeChange}
                                className="hidden-resume-input"
                            />

                            {/* Newly selected resume */}
                            {resume && (
                                <div className="resume-name">
                                    <span>New Resume Selected</span>
                                    <strong>{resume.name}</strong>
                                    <p>Click Save Profile to replace your resume.</p>
                                </div>
                            )}

                            {/* Previously uploaded resume */}
                            {!resume && resumePath && (
                                <div className="resume-name">

                                    <div className="resume-file-info">
                                        <span className="resume-icon">📄</span>

                                        <div>
                                            <strong>
                                                {resumeFileName || 'My Resume'}
                                            </strong>
                                            <p>Uploaded successfully</p>
                                        </div>

                                        <span className="resume-status">✓</span>
                                    </div>

                                    <div className="resume-actions">
                                        <a
                                            href={getFileURL(resumePath)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View Resume
                                        </a>

                                        <a
                                            href={getFileURL(resumePath)}
                                            download={resumeFileName || 'Resume'}
                                        >
                                            Download
                                        </a>
                                    </div>
                                </div>
                            )}

                            <p className="resume-hint">
                                Supported formats: PDF and DOCX. Maximum 5 MB.
                            </p>

                        </div>
                    </section>

                    {/* Save Profile */}
                    <div className="profile-submit">
                        <button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Profile'}
                        </button>
                    </div>

                </form>
            </div>
        </>
    );
}

export default Profile;
