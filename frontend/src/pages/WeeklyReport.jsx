import { useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, BookOpen, CalendarDays, Clock3, Flame, Star, TrendingUp } from 'lucide-react'

const reportData = {
    'This week': { time: '4h 25m', books: '3', pages: '186', days: [34, 52, 41, 72, 48, 89, 62], labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    'Last week': { time: '3h 56m', books: '2', pages: '154', days: [29, 48, 38, 63, 42, 75, 58], labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
}

function WeeklyReport() {
    const [range, setRange] = useState('This week')
    const data = reportData[range]

    function downloadReport() {
        const rows = [['Day', 'Reading minutes'], ...data.labels.map((day, index) => [day, data.days[index]])]
        const csv = rows.map((row) => row.join(',')).join('\n')
        const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
        const link = document.createElement('a')
        link.href = url
        link.download = `bookbuddy-${range.toLowerCase().replace(' ', '-')}.csv`
        link.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="screen-page weekly-report-page">
            <div className="screen-heading"><div><span className="section-kicker">A LOOK BACK AT YOUR PAGES</span><h1>Weekly reading report</h1><p>Your reading week, gathered in one thoughtful little summary.</p></div><button className="button export-button" type="button" onClick={downloadReport}><ArrowDownToLine size={15} /> Download report</button></div>
            <section className="report-hero"><div className="report-hero-copy"><span className="hero-kicker"><CalendarDays size={14} /> YOUR READING RECAP</span><h2>A lovely week<br />with a book in hand.</h2><p>You showed up for your stories on five different days.</p><span className="report-date">May 20 — May 26, 2024</span></div><div className="report-hero-stats"><div><Clock3 size={16} /><strong>{data.time}</strong><span>reading time</span></div><div><BookOpen size={16} /><strong>{data.books}</strong><span>books opened</span></div><div><Flame size={16} /><strong>5 days</strong><span>reading streak</span></div></div></section>
            <div className="report-range-row"><div><span className="section-kicker">YOUR READING RHYTHM</span><h2>Time well spent</h2></div><div className="report-range-tabs">{Object.keys(reportData).map((value) => <button key={value} type="button" className={range === value ? 'selected' : ''} onClick={() => setRange(value)}>{value}</button>)}</div></div>
            <div className="report-main-grid"><section className="panel report-chart-panel"><div className="report-chart-summary"><div><strong>{data.time}</strong><span>total this week</span></div><span className="report-growth"><ArrowUpRight size={14} /> 12% <small>vs. last week</small></span></div><div className="report-chart"><div className="report-chart-lines"><i /><i /><i /><i /></div><div className="report-columns">{data.days.map((height, index) => <div className="report-column-day" key={`${range}-${index}`}><span className={`report-column${index === 5 ? ' highlight' : ''}`} style={{ height: `${height}%` }} /><small>{data.labels[index]}</small></div>)}</div></div><div className="report-chart-foot"><span>Reading time by day</span><span>Daily goal <strong>30 min</strong></span></div></section>
                <section className="report-goal-panel"><span className="goal-icon"><Star size={18} /></span><span className="section-kicker">WEEKLY GOAL</span><strong>5 <small>of 7 days</small></strong><p>You’re two days away from your weekly reading goal.</p><div className="goal-progress"><span style={{ width: '71%' }} /></div><div className="goal-progress-label"><span>5 days</span><span>7 days</span></div><div className="report-page-count"><BookOpen size={15} /><span>{data.pages} pages<small>turned this week</small></span></div></section></div>
            <div className="report-bottom-grid"><section className="panel report-books-panel"><div className="section-heading"><div><span className="section-kicker">MOST VISITED THIS WEEK</span><h2>Your reading shelf</h2></div><BookOpen size={17} className="report-shelf-icon" /></div><div className="report-book-row"><span className="report-book-cover book-tone-lilac"><BookOpen size={17} /></span><span><strong>The Midnight Library</strong><small>Matt Haig</small></span><span className="report-book-minutes">2h 10m</span></div><div className="report-book-row"><span className="report-book-cover book-tone-mint"><BookOpen size={17} /></span><span><strong>Atomic Habits</strong><small>James Clear</small></span><span className="report-book-minutes">1h 35m</span></div><div className="report-book-row"><span className="report-book-cover book-tone-peach"><BookOpen size={17} /></span><span><strong>Educated</strong><small>Tara Westover</small></span><span className="report-book-minutes">40m</span></div></section><section className="panel report-insight-panel"><div className="section-heading"><div><span className="section-kicker">A SMALL OBSERVATION</span><h2>Your week in words</h2></div><TrendingUp size={17} className="report-shelf-icon" /></div><div className="insight-mark">“</div><p>Saturday was your longest reading day. You gave yourself a little over an hour with a book.</p><div className="insight-footer"><span className="insight-dot" /> You read on 5 out of 7 days</div></section></div>
        </div>
    )
}

export default WeeklyReport
