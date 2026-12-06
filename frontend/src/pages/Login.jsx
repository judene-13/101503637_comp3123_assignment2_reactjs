import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errorMessage';

function Login() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (!identifier.trim() || !password) {
            setError('Please complete all fields.');
            return;
        }

        const value = identifier.trim();

        if (value.includes('@') &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            setError('Please enter a valid email address.');
            return;
        }

        setLoading(true);

        try {
            const credentials = value.includes('@')
                ? { email: value.toLowerCase(), password }
                : { username: value, password };

            await login(credentials);
            navigate('/employees', { replace: true });
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    if (isAuthenticated) {
        return <Navigate to="/employees" replace />;
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="brand-label">EMPLOYEE MANAGEMENT</div>

                <h1>Welcome back</h1>
                <p className="muted">Sign in to manage your employees.</p>

                {searchParams.get('registered') && (
                    <p className="success-message" role="status">
                        Account created successfully. Please sign in.
                    </p>
                )}

                {searchParams.get('expired') && (
                    <p className="error-message" role="alert">
                        Your session has expired. Please sign in again.
                    </p>
                )}

                {error && (
                    <p className="error-message" role="alert">{error}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <label htmlFor="identifier">Username or email</label>
                    <input
                        id="identifier"
                        type="text"
                        autoComplete="username"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button
                        className="primary-button full-width"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign in'}
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Create account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
