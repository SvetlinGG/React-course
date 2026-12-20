export default function Register() {
    return (
        <section className="panel auth">
            <h2>Register</h2>
            <form>
                <label htmlFor="register-email">Email</label>
                <input
                    id="register-email"
                    className="field"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                />

                <label htmlFor="register-password">Password</label>
                <input
                    id="register-password"
                    className="field"
                    type="password"
                    name="password"
                    autoComplete="new-password"
                    required
                />

                <label htmlFor="register-repass">Repeat password</label>
                <input
                    id="register-repass"
                    className="field"
                    type="password"
                    name="rePassword"
                    autoComplete="new-password"
                    required
                />

                <button className="save" type="submit">Register</button>
            </form>
            <p>Already have an account? <a href="#login">Login</a></p>
        </section>
    );
}
