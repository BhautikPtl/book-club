import { useMemo, useState } from 'react'
import { BookOpen, Check, ChevronRight, Compass, Search, UsersRound } from 'lucide-react'

const clubList = [
    { id: 1, name: 'The Cozy Chapter', topic: 'Contemporary fiction', members: 128, book: 'Remarkably Bright Creatures', host: 'Hosted by Priya S.', tone: 'club-lilac', initials: 'CC', days: 'Weekly' },
    { id: 2, name: 'Pages & Perspectives', topic: 'Memoir and life stories', members: 86, book: 'Crying in H Mart', host: 'Hosted by Marcus T.', tone: 'club-peach', initials: 'PP', days: 'Every other week' },
    { id: 3, name: 'Small Steps Society', topic: 'Personal growth', members: 214, book: 'Four Thousand Weeks', host: 'Hosted by Lena W.', tone: 'club-mint', initials: 'SS', days: 'Weekly' },
    { id: 4, name: 'The Long Way Around', topic: 'Fantasy & adventure', members: 74, book: 'The Priory of the Orange Tree', host: 'Hosted by Eli R.', tone: 'club-blue', initials: 'LW', days: 'Monthly' },
    { id: 5, name: 'Sunday Book Table', topic: 'A little bit of everything', members: 302, book: 'The Midnight Library', host: 'Hosted by Anika D.', tone: 'club-gold', initials: 'ST', days: 'Sundays' },
    { id: 6, name: 'Quietly Curious', topic: 'Science and big questions', members: 95, book: 'A Brief History of Nearly Everything', host: 'Hosted by Sam K.', tone: 'club-rose', initials: 'QC', days: 'Twice a month' },
]

function ReadingClubs() {
    const [tab, setTab] = useState('Discover')
    const [query, setQuery] = useState('')
    const [joined, setJoined] = useState(new Set([5]))
    const visibleClubs = useMemo(() => clubList.filter((club) => {
        const matchesText = `${club.name} ${club.topic} ${club.book}`.toLowerCase().includes(query.toLowerCase())
        return matchesText && (tab === 'Discover' || joined.has(club.id))
    }), [query, tab, joined])

    function toggleJoined(id) {
        setJoined((current) => {
            const next = new Set(current)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
        })
    }

    return (
        <div className="screen-page clubs-page">
            <div className="screen-heading"><div><span className="section-kicker">FIND YOUR PEOPLE</span><h1>Reading clubs</h1><p>Good books are even better when you talk about them.</p></div><button className="button button-primary" type="button"><UsersRound size={15} /> Start a club</button></div>
            <div className="clubs-hero"><div className="clubs-hero-copy"><span className="club-hero-icon"><Compass size={17} /></span><div><h2>A good story can start anywhere.</h2><p>Explore reader-led clubs by genre, mood, or your next favorite book.</p></div></div><label className="club-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search clubs or books" aria-label="Search reading clubs" /></label></div>
            <div className="clubs-toolbar"><div className="filter-tabs" role="tablist" aria-label="Club list view"><button type="button" className={`filter-tab${tab === 'Discover' ? ' selected' : ''}`} role="tab" aria-selected={tab === 'Discover'} onClick={() => setTab('Discover')}>Discover clubs <span>24</span></button><button type="button" className={`filter-tab${tab === 'Your clubs' ? ' selected' : ''}`} role="tab" aria-selected={tab === 'Your clubs'} onClick={() => setTab('Your clubs')}>Your clubs <span>{joined.size}</span></button></div><span className="club-result-count">{visibleClubs.length} clubs to explore</span></div>
            <div className="club-grid">{visibleClubs.map((club) => <article className="club-card" key={club.id}><div className={`club-card-art ${club.tone}`}><span className="club-initials">{club.initials}</span><span className="club-art-mark"><BookOpen size={24} /></span><span className="club-meeting-tag">{club.days}</span></div><div className="club-card-body"><span className="club-topic">{club.topic}</span><h2>{club.name}</h2><p className="club-book"><BookOpen size={13} /> Reading <strong>{club.book}</strong></p><div className="club-card-footer"><span className="club-member-count"><UsersRound size={14} /> {club.members} readers</span><span className="club-host">{club.host}</span></div><button type="button" className={`join-club${joined.has(club.id) ? ' joined' : ''}`} onClick={() => toggleJoined(club.id)}>{joined.has(club.id) ? <><Check size={14} /> Joined</> : <>Join club <ChevronRight size={14} /></>}</button></div></article>)}{visibleClubs.length === 0 && <div className="empty-result"><UsersRound size={22} /><strong>No clubs found</strong><span>Try another search or browse all clubs.</span></div>}</div>
        </div>
    )
}

export default ReadingClubs
