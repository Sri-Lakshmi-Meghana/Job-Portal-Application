
import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import './ResetPassword.css';

function ResetPassword() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get('token');

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');

        if (!token) {
            setError('Invalid or missing reset link!');
            return;
        }

        if (password.length < 8) {
            setError('Password must contain at least 8 characters!');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        try {
            const response = await api.post('/auth/reset-password', {
                token,
                newPassword: password
            });

            setMessage(response.data.message);

            setPassword('');
            setConfirmPassword('');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to reset password. Please try again.'
            );
        }
    };

    return (
        <>
            <Navbar />

            <div className="reset-container">
                <div className="reset-box">

                    <h2>Reset Password</h2>

                    <p>Enter your new password below.</p>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="password"
                            placeholder="Enter new password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength="8"
                            required
                        />

                        <input
                            type="password"
                            placeholder="Confirm new password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            minLength="8"
                            required
                        />

                        <button type="submit">
                            Reset Password
                        </button>

                    </form>

                    {message && (
                        <p className="success-message">{message}</p>
                    )}

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <Link to="/login">Back to Login</Link>

                </div>
            </div>
        </>
    );
}

export default ResetPassword;
