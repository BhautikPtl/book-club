import { useState } from 'react'
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout.jsx'

function RegistrationPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [acceptedTerms, setAcceptedTerms] = useState(false)
    const [message, setMessage] = useState('')

    function submitRegistration(event) {
        event.preventDefault()
        setMessage('Your profile is ready to connect to an account service.')
    }

    return (
        <AuthLayout>
            <section className="auth-card-content registration-content">
                <span className="auth-kicker">A GOOD PLACE TO BEGIN</span>
                <h1>Make a little room.</h1>
                <p className="auth-description">Create your BookBuddy account and find your next favorite reading circle.</p>
                <form className="auth-form registration-form" onSubmit={submitRegistration}>
                    <label className="auth-field"><span>Your name</span><span className="auth-input-wrap"><UserRound size={16} /><input autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="How should we call you?" /></span></label>
                    <label className="auth-field"><span>Email address</span><span className="auth-input-wrap"><Mail size={16} /><input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></span></label>
                    <label className="auth-field"><span>Create a password</span><span className="auth-input-wrap"><LockKeyhole size={16} /><input type={showPassword ? 'text' : 'password'} autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" /><button className="password-visibility" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label>
                    <div className="password-hint"><span className={password.length >= 8 ? 'complete' : ''}><Check size={11} /> At least 8 characters</span><span className={/[0-9]/.test(password) ? 'complete' : ''}><Check size={11} /> One number</span></div>
                    <label className="auth-checkbox terms-checkbox"><input type="checkbox" checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} required /><span>I agree to the <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</span></label>
                    <button className="auth-submit" type="submit" disabled={!acceptedTerms}>Create account <ArrowRight size={16} /></button>
                    {message && <p className="auth-message" role="status">{message}</p>}
                </form>
                <p className="auth-switch">Already have a BookBuddy account? <Link to="/login">Sign in <ArrowRight size={13} /></Link></p>
            </section>
        </AuthLayout>
    )
}

export default RegistrationPage
