import {useState} from 'react'
import {Link} from 'react-router';
import '../auth.form.scss';
import '../../../styles/button.scss';
import { useAuth } from '../hooks/useAuth.js';
import { useNavigate } from 'react-router';
const Login = () => {
    const navigate = useNavigate();
    const {loading, error, handleLogin} = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        const loggedIn = await handleLogin({email, password});
        if (loggedIn) {
            navigate('/');
        }
    }
    if (loading) {
        return (
            <span>Loading...</span>
        );
    }
    return (
        <main className="auth-page">
            <div className="form-container">
                <header className="form-heading">
                    <p className="form-eyebrow">WELCOME BACK</p>
                    <h1>Login</h1>
                    <p className="form-description">Enter your details to access your account.</p>
                </header>
                <form onSubmit={handleSubmit}>
                    {error && <p role="alert">{error}</p>}
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input onChange={(e) => setEmail(e.target.value)} type="email" id="email" name="email" placeholder="you@example.com" autoComplete="email" required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input onChange={(e) => setPassword(e.target.value)} type="password" id="password" name="password" placeholder="Enter your password" autoComplete="current-password" required />
                    </div>
                    <button className="button button-primary" type="submit" disabled={loading}>
                        {loading && <span className="button-spinner" aria-hidden="true" />}
                        <span>{loading ? 'Logging in...' : 'Login'}</span>
                    </button>
                </form>
                <p className="form-footer">Don't have an account? <Link to="/register">Register</Link></p>
            </div>
        </main>
    )
}

export default Login
