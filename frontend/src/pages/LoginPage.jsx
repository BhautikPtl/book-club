import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout.jsx'

function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [remember, setRemember] = useState(true)
    const [message, setMessage] = useState('')

    function submitLogin(event) {
        event.preventDefault()
        setMessage('Your sign-in form is ready to connect to an account service.')
    }

    return (
        <AuthLayout>
            <section className="auth-card-content">
                <span className="auth-kicker">WELCOME BACK, READER</span>
                <h1>Come on in.</h1>
                <p className="auth-description">Your books, notes, and reading circle are right where you left them.</p>
                <form className="auth-form" onSubmit={submitLogin}>
                    <label className="auth-field"><span>Email address</span><span className="auth-input-wrap"><Mail size={16} /><input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></span></label>
                    <label className="auth-field"><span>Password</span><span className="auth-input-wrap"><LockKeyhole size={16} /><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" /><button className="password-visibility" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label>
                    <div className="auth-form-options"><label className="auth-checkbox"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span>Remember me</span></label><button className="auth-text-button" type="button" onClick={() => setMessage('Password reset is available once your account service is connected.')}>Forgot password?</button></div>
                    <button className="auth-submit" type="submit">Sign in <ArrowRight size={16} /></button>
                    {message && <p className="auth-message" role="status">{message}</p>}
                </form>
                <p className="auth-switch">New to BookBuddy? <Link to="/register">Create an account <ArrowRight size={13} /></Link></p>
            </section>
        </AuthLayout>
    )
}

export default LoginPage
