
import { Link, useNavigate } from 'react-router';
import request from '../util/response';
import { signUp } from '../util/auth';

export default function Register({
    user,
    onRegister
}) {

    const navigate = useNavigate();

    const registerHandler = async (formData) => {
        const fullName = formData.get('fullName');
        const email = formData.get('email');
        const password = formData.get('password');
        const confirmPassword = formData.get('rePassword')

        //console.log(user);

        if (password !== confirmPassword){
            return alert('Passwords do not match!')
        }
        if (!email || !password || !fullName){
            return alert('All fields are required!')
        }

        try {
            const result = await signUp(email, password, fullName);
            onRegister({
                email: result.user.email,
                fullName: result.user.user_metadata.full_name,
                accessToken: result.access_token,
            })
            navigate('/');
        } catch (error) {
            alert(error.message)
        }

        
        
    }


    return (
        <>
        
        <section className="panel auth">
            {user && <h3>Welcome, {user.email} !</h3>}
            <h2>Create account</h2>
            <p className="subtitle">Start organizing your tasks</p>
            <form action={registerHandler}>
                <label htmlFor="register-fullname">Full name</label>
                <input
                    id="register-fullname"
                    className="field"
                    type="text"
                    name="fullName"
                    placeholder="your name here..."
                    autoComplete="name"
                    required
                />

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
            <p className="switch">Already have an account? <Link to="/login">Login</Link></p>
        </section>
        </>
    );
}
