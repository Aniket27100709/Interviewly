import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import '../auth.form.scss';
import '../../../styles/button.scss';
import { useAuth } from '../hooks/useAuth.js';

const Register = () => {
    const navigate = useNavigate();
    const { loading, error, handleRegister } = useAuth();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const registered = await handleRegister({ username, email, password });
        if (registered) {
            navigate('/');
        }
    }

    if (loading) {
        return <span>Loading...</span>;
    }

    return (
        <main className="auth-page">
            <div className="form-container">
                <header className="form-heading">
                    <p className="form-eyebrow">WELCOME BACK</p>
                    <h1>Register</h1>
                    <p className="form-description">Enter your details to create an account.</p>
                </header>
                <form onSubmit={handleSubmit}>
                    {error && <p role="alert">{error}</p>}
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input onChange={(e) => setUsername(e.target.value)} type="text" id="username" name="username" placeholder="Enter your username" autoComplete="username" required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input onChange={(e) => setEmail(e.target.value)} type="email" id="email" name="email" placeholder="you@example.com" autoComplete="email" required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input onChange={(e) => setPassword(e.target.value)} type="password" id="password" name="password" placeholder="Enter your password" autoComplete="new-password" required />
                    </div>
                    <button className="button button-primary" type="submit" disabled={loading}>
                        {loading && <span className="button-spinner" aria-hidden="true" />}
                        <span>{loading ? 'Registering...' : 'Register'}</span>
                    </button>
                </form>
                <p className="form-footer">Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </main>
    )
}

export default Register
