
import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import './ForgotPassword.css';

function ForgotPassword() {

    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {
            const response = await api.post(
                '/auth/forgot-password',
                { email }
            );

            setMessage(response.data.message);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to send reset link. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="forgot-container">

            <div className="forgot-box">

                <h2>Forgot Password?</h2>

                <p>
                    Enter your registered email address.
                    We will send you a password reset link.
                </p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Reset Link'}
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
    );
}

export default ForgotPassword;
