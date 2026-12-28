import { useNavigate } from 'react-router';
import { Link } from 'react-router';

export default function Login({
    user,
    onLogin
}) {

    const navigate = useNavigate();

    const loginHandler = async (formData) => {

    }

    
    return (
        <section className="panel auth">
            <h2>Welcome back</h2>
            <p className="subtitle">Log in to your account</p>
            <form>
                <label htmlFor="login-email">Email</label>
                <input
                    id="login-email"
                    className="field"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                />

                <label htmlFor="login-password">Password</label>
                <input
                    id="login-password"
                    className="field"
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    required
                />

                <button className="save" type="submit">Login</button>
            </form>
            <p className="switch">Don't have an account? <Link to="/register">Register</Link></p>
        </section>
    );
}
