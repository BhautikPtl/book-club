import { ArrowRight, BookOpen, CalendarDays, ChevronRight, Clock3, Flame, MoreHorizontal, Plus, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const readingNow = [
    { title: 'The Midnight Library', author: 'Matt Haig', cover: 'OL29484136M', progress: 68, color: 'lilac' },
    { title: 'Atomic Habits', author: 'James Clear', cover: 'OL27258M', progress: 42, color: 'mint' },
    { title: 'Educated', author: 'Tara Westover', cover: 'OL20087966M', progress: 24, color: 'peach' },
]

const activity = [
    { initials: 'JS', name: 'Jamie shared a note', detail: '“A beautiful way to think about starting over.”', time: '12 min ago', color: 'rose' },
    { initials: 'RK', name: 'Reading Circle is meeting', detail: 'The Thursday chapter chat starts at 6:00 PM.', time: '1 hr ago', color: 'blue' },
    { initials: 'ML', name: 'You reached a new milestone', detail: 'That makes 5 days of reading in a row!', time: 'Yesterday', color: 'gold' },
]

function Dashboard() {
    return (
        <div className="dashboard-page">
            <div className="welcome-row">
                <div>
                    <div className="eyebrow"><Sparkles size={14} /> TUESDAY, MAY 21, 2024</div>
                    <h1>Good morning, Alex <span className="wave">✳</span></h1>
                    <p className="welcome-copy">A little reading can make a lovely day.</p>
                </div>
                <Link className="button button-primary" to="/books/new"><Plus size={17} /> Add a book</Link>
            </div>

            <section className="hero-panel">
                <div className="hero-copy">
                    <span className="hero-kicker"><Flame size={14} /> YOUR READING STREAK</span>
                    <h2>You're on a roll,<br />keep the pages turning.</h2>
                    <p>Five days in a row. Your next chapter is waiting.</p>
                    <Link className="hero-link" to="/progress">See your progress <ArrowRight size={15} /></Link>
                </div>
                <div className="streak-art" aria-label="Five day reading streak">
                    <div className="streak-sun" />
                    <div className="streak-number">05<span>days</span></div>
                    <div className="streak-dots"><i /><i /><i /><i /><i /></div>
                    <span className="streak-caption">A chapter a day</span>
                </div>
                <span className="hero-deco hero-deco-one" /><span className="hero-deco hero-deco-two" />
            </section>

            <div className="dashboard-grid">
                <section className="panel reading-panel">
                    <div className="section-heading">
                        <div><span className="section-kicker">PICK UP WHERE YOU LEFT OFF</span><h2>Currently reading</h2></div>
                        <Link className="text-link" to="/books">View bookshelf <ChevronRight size={15} /></Link>
                    </div>
                    <div className="reading-list">
                        {readingNow.map((book) => (
                            <article className="reading-item" key={book.title}>
                                <img className={`book-cover cover-${book.color}`} src={`https://covers.openlibrary.org/b/olid/${book.cover}-M.jpg`} alt={`${book.title} cover`} />
                                <div className="reading-info">
                                    <div className="reading-info-top"><div><h3>{book.title}</h3><span>{book.author}</span></div><button className="quiet-icon" type="button" aria-label={`More options for ${book.title}`}><MoreHorizontal size={19} /></button></div>
                                    <div className="progress-meta"><span>{book.progress}% complete</span><span>{100 - book.progress} pages left</span></div>
                                    <div className="progress-track"><span style={{ width: `${book.progress}%` }} /></div>
                                </div>
                            </article>
                        ))}
                    </div>
                    <Link className="add-book-row" to="/books/new"><span className="add-book-icon"><Plus size={17} /></span><span>Add another book to your stack</span><ChevronRight size={16} /></Link>
                </section>

                <section className="panel stats-panel">
                    <div className="section-heading"><div><span className="section-kicker">YOUR LITTLE WINS</span><h2>This week</h2></div><button className="quiet-icon" type="button" aria-label="Choose report period"><CalendarDays size={18} /></button></div>
                    <div className="weekly-hero"><div className="weekly-total">4<span>h</span> 25<span>m</span></div><span className="weekly-label">of reading time</span><div className="weekly-change"><span>↗ 12%</span> more than last week</div></div>
                    <div className="chart-wrap" aria-label="Reading minutes by day">
                        <div className="chart-grid"><i /><i /><i /><i /></div>
                        <div className="bar-chart">
                            {[34, 52, 41, 72, 48, 89, 62].map((height, index) => <div className="chart-day" key={index}><span className={`chart-bar${index === 5 ? ' chart-bar-highlight' : ''}`} style={{ height: `${height}%` }} /><small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</small></div>)}
                        </div>
                    </div>
                    <Link className="report-link" to="/report">See weekly report <ArrowRight size={15} /></Link>
                </section>

                <section className="panel activity-panel">
                    <div className="section-heading"><div><span className="section-kicker">A LITTLE HAPPENING</span><h2>Recent activity</h2></div><Link className="quiet-icon" to="/notifications" aria-label="All notifications"><ArrowRight size={17} /></Link></div>
                    <div className="activity-list">
                        {activity.map((item) => <article className="activity-item" key={item.name}><span className={`avatar activity-avatar avatar-${item.color}`}>{item.initials}</span><div className="activity-copy"><div className="activity-title"><strong>{item.name}</strong><time>{item.time}</time></div><p>{item.detail}</p></div></article>)}
                    </div>
                    <Link className="activity-footer" to="/clubs"><BookOpen size={16} /> Find your next book conversation <ChevronRight size={15} /></Link>
                </section>

                <section className="panel reminder-panel">
                    <div className="section-heading"><div><span className="section-kicker">A GENTLE NUDGE</span><h2>Your next reading date</h2></div><Clock3 size={19} className="reminder-icon" /></div>
                    <div className="reminder-date"><span className="date-day">23</span><span><strong>Thursday</strong><small>May 2024 · 6:00 PM</small></span><span className="date-tag">in 2 days</span></div>
                    <div className="reminder-book"><span className="reminder-book-art"><BookOpen size={20} /></span><span><strong>Reading Circle</strong><small>Chapter 8 discussion</small></span></div>
                    <Link className="report-link" to="/reminders">Manage reminders <ArrowRight size={15} /></Link>
                </section>
            </div>
        </div>
    )
}

export default Dashboard