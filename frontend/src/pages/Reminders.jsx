import { useState } from 'react'
import { Bell, BookOpen, CalendarDays, Check, Clock3, Plus, SlidersHorizontal, X } from 'lucide-react'

const initialReminders = [
    { id: 1, title: 'A few quiet pages', book: 'The Midnight Library', schedule: 'Every day · 8:30 PM', enabled: true, tone: 'reminder-lilac' },
    { id: 2, title: 'Morning chapter', book: 'Atomic Habits', schedule: 'Weekdays · 7:15 AM', enabled: true, tone: 'reminder-mint' },
    { id: 3, title: 'Reading Circle', book: 'Chapter 9 discussion', schedule: 'Thursday · 6:00 PM', enabled: true, tone: 'reminder-peach' },
    { id: 4, title: 'Weekend reading hour', book: 'Pick up where you left off', schedule: 'Saturday · 10:00 AM', enabled: false, tone: 'reminder-blue' },
]

function Reminders() {
    const [reminders, setReminders] = useState(initialReminders)
    const [formOpen, setFormOpen] = useState(false)
    const [title, setTitle] = useState('')
    const [schedule, setSchedule] = useState('Every day · 8:00 PM')

    function toggleReminder(id) {
        setReminders((current) => current.map((reminder) => reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder))
    }

    function addReminder(event) {
        event.preventDefault()
        if (!title.trim()) return
        setReminders((current) => [...current, { id: Date.now(), title: title.trim(), book: 'Your reading time', schedule, enabled: true, tone: 'reminder-lilac' }])
        setTitle('')
        setFormOpen(false)
    }

    return (
        <div className="screen-page reminders-page">
            <div className="screen-heading"><div><span className="section-kicker">A GENTLE NUDGE, WHEN YOU NEED IT</span><h1>Reading reminders</h1><p>Make a little room in your day for the next chapter.</p></div><button className="button button-primary" type="button" onClick={() => setFormOpen((open) => !open)}>{formOpen ? <X size={15} /> : <Plus size={15} />} {formOpen ? 'Close' : 'New reminder'}</button></div>
            <div className="reminders-summary"><span className="reminders-bell"><Bell size={20} /></span><div><strong>{reminders.filter((reminder) => reminder.enabled).length} reminders are on</strong><span>Your next nudge is Thursday at 6:00 PM</span></div><button className="quiet-icon" type="button" aria-label="Reminder settings"><SlidersHorizontal size={17} /></button></div>
            {formOpen && <form className="new-reminder-form" onSubmit={addReminder}><label className="form-field"><span>Reminder name</span><input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Read before bed" required /></label><label className="form-field"><span>When</span><select value={schedule} onChange={(event) => setSchedule(event.target.value)}><option>Every day · 8:00 PM</option><option>Weekdays · 7:30 AM</option><option>Saturday · 10:00 AM</option><option>Thursday · 6:00 PM</option></select></label><button className="button button-primary" type="submit"><Check size={15} /> Save reminder</button></form>}
            <div className="reminder-section-heading"><div><span className="section-kicker">YOUR ROUTINE</span><h2>Planned reading moments</h2></div><span>{reminders.length} total</span></div>
            <div className="reminder-list">{reminders.map((reminder) => <article className={`reminder-row${reminder.enabled ? '' : ' reminder-off'}`} key={reminder.id}><span className={`reminder-row-icon ${reminder.tone}`}><BookOpen size={18} /></span><div className="reminder-row-copy"><strong>{reminder.title}</strong><span>{reminder.book}</span><small><CalendarDays size={12} /> {reminder.schedule}</small></div><span className={`reminder-next${reminder.enabled ? '' : ' next-off'}`}><Clock3 size={13} /> {reminder.enabled ? 'Upcoming' : 'Paused'}</span><button className={`switch${reminder.enabled ? ' on' : ''}`} role="switch" aria-checked={reminder.enabled} aria-label={`${reminder.enabled ? 'Pause' : 'Enable'} ${reminder.title}`} type="button" onClick={() => toggleReminder(reminder.id)}><span /></button></article>)}</div>
            <div className="reminder-tip"><span className="tip-spark">i</span><span><strong>Keep it kind to yourself.</strong> Reminders are here to help, not to hurry you. Change them whenever your routine changes.</span></div>
        </div>
    )
}

export default Reminders
