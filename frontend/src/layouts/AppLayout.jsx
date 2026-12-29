import { NavLink, Outlet } from 'react-router-dom'
import {
    Bell,
    BookMarked,
    BookOpen,
    ChartNoAxesCombined,
    CircleHelp,
    Clock3,
    LayoutDashboard,
    MessageCircle,
    Plus,
    Search,
    Settings2,
    UsersRound,
} from 'lucide-react'

const navigation = [
    { label: 'Dashboard', to: '/', icon: LayoutDashboard, end: true },
    { label: 'My Bookshelf', to: '/books', icon: BookMarked },
    { label: 'Reading Clubs', to: '/clubs', icon: UsersRound },
    { label: 'Reading Progress', to: '/progress', icon: ChartNoAxesCombined },
    { label: 'Book Notes', to: '/notes', icon: BookOpen },
    { label: 'Group Discussion', to: '/discussion', icon: MessageCircle },
    { label: 'Reminders', to: '/reminders', icon: Clock3 },
]

function AppLayout() {
    return (
        <div className="app-frame">
            <aside className="sidebar">
                <NavLink className="brand" to="/" aria-label="BookBuddy dashboard">
                    <span className="brand-mark"><BookOpen size={20} strokeWidth={2.2} /></span>
                    <span>Book<span className="brand-accent">Buddy</span></span>
                </NavLink>

                <div className="sidebar-label">Workspace</div>
                <nav className="primary-nav" aria-label="Main navigation">
                    {navigation.map(({ label, to, icon: Icon, end }) => (
                        <NavLink
                            key={label}
                            to={to}
                            end={end}
                            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                        >
                            <Icon size={18} strokeWidth={1.8} />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-label sidebar-label-lower">Your account</div>
                <NavLink className="nav-link" to="/report">
                    <ChartNoAxesCombined size={18} strokeWidth={1.8} /><span>Weekly Report</span>
                </NavLink>
                <NavLink className="nav-link" to="/settings">
                    <Settings2 size={18} strokeWidth={1.8} /><span>Settings</span>
                </NavLink>

                <div className="sidebar-bottom">
                    <div className="help-card">
                        <span className="help-icon"><CircleHelp size={17} /></span>
                        <div><strong>Need a hand?</strong><span>Visit the reading guide</span></div>
                    </div>
                    <button className="profile-mini" type="button">
                        <span className="avatar avatar-small">AM</span>
                        <span className="profile-mini-copy"><strong>Alex Morgan</strong><span>Book enthusiast</span></span>
                        <span className="profile-dots" aria-hidden="true">···</span>
                    </button>
                </div>
            </aside>

            <main className="main-column">
                <header className="topbar">
                    <label className="global-search">
                        <Search size={17} />
                        <input aria-label="Search books and clubs" placeholder="Search books, clubs, notes..." />
                        <kbd>⌘ K</kbd>
                    </label>
                    <div className="topbar-actions">
                        <NavLink className="topbar-add" to="/books/new"><Plus size={16} /> Add a book</NavLink>
                        <NavLink className="icon-button notification-button" to="/notifications" aria-label="Notifications">
                            <Bell size={19} /><span className="notification-dot" />
                        </NavLink>
                        <button className="topbar-user" type="button" aria-label="Open profile">
                            <span className="avatar avatar-top">AM</span>
                        </button>
                    </div>
                </header>
                <div className="page-content"><Outlet /></div>
            </main>
        </div>
    )
}

export default AppLayout