import { BookOpen, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'

function AuthLayout({ children }) {
    return (
        <div className="auth-shell">
            <aside className="auth-visual">
                <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1500&q=85" alt="A stack of books waiting to be read" />
                <div className="auth-visual-overlay" />
                <Link className="auth-brand" to="/login"><span><BookOpen size={19} /></span> BookBuddy</Link>
                <div className="auth-visual-copy"><span className="auth-overline">A LITTLE MORE ROOM FOR STORIES</span><h2>Your next chapter<br />starts here.</h2><p>Find a book you love, then find the readers who love it too.</p></div>
                <div className="auth-quote"><Quote size={17} /><p>“A reader lives a thousand lives before he dies.”</p><span>George R. R. Martin</span></div>
                <div className="auth-photo-credit">A cozy corner for every kind of reader.</div>
            </aside>
            <main className="auth-form-side"><div className="auth-mobile-brand"><span><BookOpen size={18} /></span> BookBuddy</div>{children}<div className="auth-footer">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</div></main>
        </div>
    )
}

export default AuthLayout
