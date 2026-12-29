import { useState } from 'react'
import { BookOpen, Check, ChevronDown, ChevronRight, Clock3, Hash, MessageCircle, MoreHorizontal, Paperclip, Pin, Send, Smile, UsersRound } from 'lucide-react'

const startingMessages = [
    { id: 1, initials: 'JS', name: 'Jamie Silva', time: '10:14 AM', color: 'avatar-rose', text: 'Just finished chapter 8 and I have so many thoughts. The way Nora keeps finding small reasons to stay in each life feels so honest.' },
    { id: 2, initials: 'RK', name: 'Riley Kim', time: '10:26 AM', color: 'avatar-blue', text: 'Yes! I loved the part about the piano. It felt like the book was asking whether a talent is still yours if you never get to use it.' },
    { id: 3, initials: 'AM', name: 'Alex Morgan', time: '10:38 AM', color: 'avatar-gold', text: 'That question really stayed with me too. I think the joy she finds in the music matters more than whether anyone else hears it.' },
    { id: 4, initials: 'ML', name: 'Morgan Lee', time: '10:51 AM', color: 'avatar-violet', text: '“You don’t have to understand life. You just have to live it.” I underlined this one twice. What line did everyone mark?' },
]

const channels = ['The Midnight Library', 'General chat', 'Next month']

function GroupDiscussion() {
    const [activeChannel, setActiveChannel] = useState(channels[0])
    const [messages, setMessages] = useState(startingMessages)
    const [draft, setDraft] = useState('')

    function sendMessage(event) {
        event.preventDefault()
        const text = draft.trim()
        if (!text) return
        setMessages((current) => [...current, { id: Date.now(), initials: 'AM', name: 'Alex Morgan', time: 'Just now', color: 'avatar-gold', text }])
        setDraft('')
    }

    return (
        <div className="screen-page discussion-page">
            <div className="screen-heading"><div><span className="section-kicker">BETTER STORIES, TOGETHER</span><h1>Group discussion</h1><p>Share a passage, a question, or whatever stayed with you.</p></div><button className="button invite-button" type="button"><UsersRound size={15} /> Invite a friend</button></div>
            <div className="discussion-layout">
                <section className="discussion-main">
                    <div className="discussion-channel-head"><div className="channel-title"><span className="channel-icon"><BookOpen size={18} /></span><div><h2>Reading Circle</h2><span><i className="online-dot" /> 8 readers · 3 online</span></div></div><div className="channel-people"><span className="avatar avatar-rose">JS</span><span className="avatar avatar-blue">RK</span><span className="avatar avatar-gold">AM</span><span className="avatar avatar-more">+5</span><button className="quiet-icon" aria-label="More discussion options" type="button"><MoreHorizontal size={18} /></button></div></div>
                    <div className="channel-tabs">{channels.map((channel) => <button key={channel} type="button" className={`channel-tab${activeChannel === channel ? ' active' : ''}`} onClick={() => setActiveChannel(channel)}><Hash size={13} /> {channel}</button>)}<button className="channel-add" type="button" aria-label="Add channel">+</button></div>
                    <div className="discussion-book-banner"><span className="discussion-cover"><BookOpen size={23} /></span><div><span className="section-kicker">CURRENTLY READING</span><strong>{activeChannel === channels[0] ? 'The Midnight Library' : activeChannel}</strong><small>by Matt Haig <span>·</span> Chapter 8 of 25</small></div><span className="discussion-progress"><span style={{ width: '68%' }} /></span><button className="quiet-icon" type="button" aria-label="Book details"><ChevronRight size={17} /></button></div>
                    <div className="pinned-topic"><span className="pinned-icon"><Pin size={14} /></span><div><strong>Today’s prompt</strong><p>Which version of Nora’s life would you want to explore for one day?</p></div><ChevronDown size={15} /></div>
                    <div className="thread-date"><span /> Tuesday, May 21 <span /></div>
                    <div className="message-list">{messages.map((message) => <article className="thread-message" key={message.id}><span className={`avatar message-avatar ${message.color}`}>{message.initials}</span><div className="message-content"><div className="message-meta"><strong>{message.name}</strong><time>{message.time}</time></div><p>{message.text}</p><div className="message-reactions"><button type="button">Love <span>2</span></button><button type="button">Read <span>1</span></button><button type="button" aria-label="Add reaction"><Smile size={13} /></button></div></div></article>)}</div>
                    <form className="reply-composer" onSubmit={sendMessage}><div className="composer-input-row"><span className="avatar composer-avatar avatar-gold">AM</span><textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={`Message # ${activeChannel}`} aria-label="Write a message" rows={2} /><button className="send-message" type="submit" aria-label="Send message" disabled={!draft.trim()}><Send size={16} /></button></div><div className="composer-tools"><button type="button" aria-label="Attach a file"><Paperclip size={15} /></button><button type="button" aria-label="Add emoji"><Smile size={15} /></button><span>Be kind. Be curious. Keep spoilers in the chapter.</span></div></form>
                </section>

                <aside className="discussion-aside">
                    <section className="discussion-side-panel"><div className="side-panel-heading"><h2>About this circle</h2><button className="quiet-icon" type="button" aria-label="Circle details"><MoreHorizontal size={16} /></button></div><p>A cozy little corner for readers who like a thoughtful story and a good cup of tea.</p><div className="circle-detail"><UsersRound size={14} /><span>8 members</span></div><div className="circle-detail"><Clock3 size={14} /><span>Thursdays at 6:00 PM</span></div><div className="circle-detail"><BookOpen size={14} /><span>One chapter each week</span></div><button className="side-outline-button" type="button">View circle details <ChevronRight size={14} /></button></section>
                    <section className="discussion-side-panel reading-plan-panel"><div className="side-panel-heading"><h2>Reading plan</h2><button className="text-link" type="button">See all</button></div><div className="plan-row plan-current"><span className="plan-check"><Check size={12} /></span><span><strong>Chapter 8</strong><small>Discussion today</small></span><span className="plan-status">Today</span></div><div className="plan-row"><span className="plan-check plan-upcoming"><span /></span><span><strong>Chapter 9</strong><small>May 28 · Next week</small></span></div><div className="plan-row"><span className="plan-check plan-upcoming"><span /></span><span><strong>Chapter 10</strong><small>June 4 · In two weeks</small></span></div></section>
                    <section className="discussion-side-panel active-members-panel"><div className="side-panel-heading"><h2>Here right now</h2><span className="members-live">3 online</span></div><div className="online-member"><span className="avatar avatar-rose">JS</span><span><strong>Jamie Silva</strong><small>Talking about chapter 8</small></span><i className="online-dot" /></div><div className="online-member"><span className="avatar avatar-blue">RK</span><span><strong>Riley Kim</strong><small>Reading in the library</small></span><i className="online-dot" /></div><div className="online-member"><span className="avatar avatar-gold">AM</span><span><strong>Alex Morgan</strong><small>Here with you</small></span><i className="online-dot" /></div></section>
                </aside>
            </div>
        </div>
    )
}

export default GroupDiscussion
