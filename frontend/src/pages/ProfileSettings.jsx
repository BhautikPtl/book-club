import { useState } from 'react'
import { Bell, BookOpen, Check, ChevronRight, Eye, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

function ProfileSettings() {
    const [activeTab, setActiveTab] = useState('Profile')
    const [name, setName] = useState('Alex Morgan')
    const [email, setEmail] = useState('alex.morgan@example.com')
    const [saved, setSaved] = useState(false)
    const [weeklyDigest, setWeeklyDigest] = useState(true)
    const [clubUpdates, setClubUpdates] = useState(true)
    const [privateProfile, setPrivateProfile] = useState(false)

    function saveSettings(event) {
        event.preventDefault()
        setSaved(true)
    }

    return (
        <div className="screen-page settings-page">
            <div className="screen-heading"><div><span className="section-kicker">MAKE THIS CORNER YOURS</span><h1>Profile & settings</h1><p>Your details, preferences, and the little things that make BookBuddy yours.</p></div></div>
            <div className="settings-layout">
                <aside className="settings-nav panel"><div className="settings-nav-user"><span className="avatar settings-avatar">AM</span><span><strong>{name}</strong><small>Book enthusiast</small></span></div>{['Profile', 'Preferences', 'Privacy'].map((tab) => <button key={tab} type="button" className={`settings-tab${activeTab === tab ? ' active' : ''}`} onClick={() => { setActiveTab(tab); setSaved(false) }}><span className="settings-tab-icon">{tab === 'Profile' ? <UserRound size={15} /> : tab === 'Preferences' ? <Bell size={15} /> : <ShieldCheck size={15} />}</span>{tab}<ChevronRight size={14} /></button>)}<div className="settings-nav-footer"><LockKeyhole size={13} /> Your account is secure</div></aside>
                <form className="settings-content panel" onSubmit={saveSettings}>
                    {activeTab === 'Profile' && <><div className="settings-section-heading"><div><h2>Personal details</h2><p>Update your name and how readers can reach you.</p></div></div><div className="settings-photo-row"><span className="avatar settings-avatar-large">AM</span><div><strong>Your profile picture</strong><small>A friendly face helps your reading circle know you.</small><Link className="settings-photo-link" to="/profile/photo">Change picture <ChevronRight size={13} /></Link></div></div><div className="settings-form-grid"><label className="form-field"><span>Display name</span><input value={name} onChange={(event) => { setName(event.target.value); setSaved(false) }} /></label><label className="form-field"><span>Email address</span><span className="settings-input-icon"><Mail size={14} /><input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false) }} /></span></label><label className="form-field settings-full-field"><span>About you <small>Optional</small></span><textarea rows={3} defaultValue="Usually found with a cup of tea and one more chapter." /></label><label className="form-field"><span>Favorite genre</span><select defaultValue="Literary fiction"><option>Literary fiction</option><option>Memoir</option><option>Fantasy</option><option>Nonfiction</option><option>Personal growth</option></select></label><label className="form-field"><span>Reading goal</span><select defaultValue="30 minutes a day"><option>15 minutes a day</option><option>30 minutes a day</option><option>1 hour a day</option><option>3 books a month</option></select></label></div></>}
                    {activeTab === 'Preferences' && <><div className="settings-section-heading"><div><h2>Your reading preferences</h2><p>Choose what you’d like to hear about from your reading world.</p></div></div><div className="settings-toggle-row"><span className="toggle-row-icon"><Mail size={16} /></span><span><strong>Weekly reading digest</strong><small>A gentle recap of your pages, notes, and new milestones.</small></span><button className={`switch${weeklyDigest ? ' on' : ''}`} role="switch" aria-checked={weeklyDigest} aria-label="Toggle weekly reading digest" type="button" onClick={() => setWeeklyDigest((value) => !value)}><span /></button></div><div className="settings-toggle-row"><span className="toggle-row-icon toggle-green"><BookOpen size={16} /></span><span><strong>Club and discussion updates</strong><small>Replies, reading plans, and upcoming circle meetings.</small></span><button className={`switch${clubUpdates ? ' on' : ''}`} role="switch" aria-checked={clubUpdates} aria-label="Toggle club updates" type="button" onClick={() => setClubUpdates((value) => !value)}><span /></button></div><label className="form-field settings-frequency"><span>Email frequency</span><select defaultValue="Weekly"><option>Daily</option><option>Weekly</option><option>Monthly</option></select></label></>}
                    {activeTab === 'Privacy' && <><div className="settings-section-heading"><div><h2>Privacy and visibility</h2><p>Decide how your reading life appears to other readers.</p></div></div><div className="settings-toggle-row"><span className="toggle-row-icon toggle-peach"><Eye size={16} /></span><span><strong>Private profile</strong><small>Only people in your reading clubs can see your profile.</small></span><button className={`switch${privateProfile ? ' on' : ''}`} role="switch" aria-checked={privateProfile} aria-label="Toggle private profile" type="button" onClick={() => setPrivateProfile((value) => !value)}><span /></button></div><div className="privacy-note"><ShieldCheck size={17} /><span><strong>Your notes stay yours.</strong><small>Personal book notes are private unless you choose to share them.</small></span></div><button className="security-link" type="button"><LockKeyhole size={15} /> Change password <ChevronRight size={14} /></button></>}
                    <div className="settings-save-row">{saved && <span className="saved-settings"><Check size={14} /> Changes saved</span>}<button className="button button-primary" type="submit">Save changes</button></div>
                </form>
            </div>
        </div>
    )
}

export default ProfileSettings
