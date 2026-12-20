export default function Login() {
    return (
        <section className="panel auth">
            <h2>Login</h2>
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
            <p>Don't have an account? <a href="#register">Register</a></p>
        </section>
    );
}
