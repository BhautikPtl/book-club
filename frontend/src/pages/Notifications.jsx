import { useMemo, useState } from 'react'
import { Bell, BookOpen, Check, CheckCheck, MessageCircle, Settings2, UsersRound } from 'lucide-react'

const initialItems = [
    { id: 1, type: 'discussion', title: 'Jamie replied to your note', detail: '“I had the same thought about the piano scene.”', time: '12 minutes ago', date: 'Today', unread: true, initials: 'JS' },
    { id: 2, type: 'club', title: 'Reading Circle meets tomorrow', detail: 'Your chapter 9 discussion starts at 6:00 PM.', time: '1 hour ago', date: 'Today', unread: true, initials: 'RC' },
    { id: 3, type: 'milestone', title: 'Five days in a row!', detail: 'You reached a new reading streak. Lovely work.', time: '3 hours ago', date: 'Today', unread: true, initials: '' },
    { id: 4, type: 'book', title: 'A new note was added to The Midnight Library', detail: 'Riley shared a favorite passage in Reading Circle.', time: 'Yesterday', date: 'Yesterday', unread: false, initials: 'RK' },
    { id: 5, type: 'reminder', title: 'Your evening reading reminder', detail: 'A few quiet pages · The Midnight Library', time: 'Yesterday', date: 'Yesterday', unread: false, initials: '' },
    { id: 6, type: 'club', title: 'Welcome to Sunday Book Table', detail: 'Anika and 301 readers are happy you’re here.', time: 'May 18', date: 'Earlier', unread: false, initials: 'ST' },
]

const notificationIcons = { discussion: MessageCircle, club: UsersRound, milestone: Check, book: BookOpen, reminder: Bell }

function Notifications() {
    const [items, setItems] = useState(initialItems)
    const [filter, setFilter] = useState('All')
    const unreadCount = items.filter((item) => item.unread).length
    const visibleItems = useMemo(() => items.filter((item) => filter === 'All' || item.unread), [items, filter])

    function markRead(id) {
        setItems((current) => current.map((item) => item.id === id ? { ...item, unread: false } : item))
    }

    function markAllRead() {
        setItems((current) => current.map((item) => ({ ...item, unread: false })))
    }

    const groupedItems = ['Today', 'Yesterday', 'Earlier'].map((date) => ({ date, notifications: visibleItems.filter((item) => item.date === date) })).filter((group) => group.notifications.length)

    return (
        <div className="screen-page notifications-page">
            <div className="screen-heading"><div><span className="section-kicker">A LITTLE UPDATE FROM YOUR READING WORLD</span><h1>Notifications</h1><p>Stay close to the people and stories you care about.</p></div><button className="notification-settings" type="button" aria-label="Notification settings"><Settings2 size={17} /></button></div>
            <div className="notification-toolbar"><div className="notification-tabs" role="tablist" aria-label="Filter notifications"><button className={filter === 'All' ? 'active' : ''} type="button" role="tab" aria-selected={filter === 'All'} onClick={() => setFilter('All')}>All <span>{items.length}</span></button><button className={filter === 'Unread' ? 'active' : ''} type="button" role="tab" aria-selected={filter === 'Unread'} onClick={() => setFilter('Unread')}>Unread <span>{unreadCount}</span></button></div><button className="mark-all-read" type="button" onClick={markAllRead} disabled={!unreadCount}><CheckCheck size={15} /> Mark all as read</button></div>
            <div className="notification-groups">{groupedItems.map((group) => <section className="notification-group" key={group.date}><div className="notification-date-heading"><h2>{group.date}</h2><span>{group.notifications.filter((item) => item.unread).length || ' '}</span></div>{group.notifications.map((item) => { const Icon = notificationIcons[item.type]; return <button className={`notification-item${item.unread ? ' unread' : ''}`} type="button" key={item.id} onClick={() => markRead(item.id)}><span className={`notification-item-icon notify-${item.type}`}>{item.initials ? <span className="notify-initials">{item.initials}</span> : <Icon size={17} />}</span><span className="notification-copy"><strong>{item.title}</strong><span>{item.detail}</span><small>{item.time}</small></span>{item.unread && <span className="unread-dot" aria-label="Unread" />}</button> })}</section>)}{groupedItems.length === 0 && <div className="empty-result"><CheckCheck size={22} /><strong>You’re all caught up</strong><span>No unread notifications right now.</span></div>}</div>
            <div className="notification-footer"><Check size={14} /> You’re all caught up with your reading circle.</div>
        </div>
    )
}

export default Notifications
