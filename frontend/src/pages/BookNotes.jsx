import { useMemo, useState } from 'react'
import { BookOpen, Check, ChevronDown, ChevronRight, Clock3, FileText, Hash, Plus, Search, Share2, Sparkles } from 'lucide-react'

const initialNotes = [
    { id: 1, title: 'The courage to begin again', book: 'The Midnight Library', author: 'Matt Haig', updated: 'Today, 9:42 AM', tags: ['Reflection', 'Favorite'], body: '“It is easy to mourn the lives we aren’t living. It is easy to wish we’d developed other talents, said yes to different offers.”\n\nWhat a tender reminder that every version of a life has its own small wonders. Nora doesn’t need a perfect life. She needs a life she can be present for.\n\nI want to remember this the next time I start measuring my own life against an imagined one.' },
    { id: 2, title: 'Make it easy to show up', book: 'Atomic Habits', author: 'James Clear', updated: 'Yesterday', tags: ['Ideas'], body: 'The most effective way to make a habit stick is to make the first step almost effortless. Put the book where I make tea, and read one page before the kettle boils.' },
    { id: 3, title: 'A different kind of education', book: 'Educated', author: 'Tara Westover', updated: 'May 18, 2024', tags: ['Passage'], body: 'Education is not only the facts we collect. It is also the courage to name what we have experienced, and the freedom to decide what those experiences mean.' },
    { id: 4, title: 'The quiet work of change', book: 'The Midnight Library', author: 'Matt Haig', updated: 'May 15, 2024', tags: ['Reflection'], body: 'Change often looks less like a grand decision and more like a small kindness we practice again tomorrow.' },
]

function BookNotes() {
    const [notes, setNotes] = useState(initialNotes)
    const [selectedId, setSelectedId] = useState(1)
    const [query, setQuery] = useState('')
    const [body, setBody] = useState(initialNotes[0].body)
    const selectedNote = notes.find((note) => note.id === selectedId) ?? notes[0]
    const visibleNotes = useMemo(() => notes.filter((note) => `${note.title} ${note.book} ${note.body}`.toLowerCase().includes(query.toLowerCase())), [notes, query])

    function selectNote(note) {
        setSelectedId(note.id)
        setBody(note.body)
    }

    function createNote() {
        const note = { id: Date.now(), title: 'A new thought', book: 'Choose a book', author: '', updated: 'Just now', tags: ['Unsorted'], body: '' }
        setNotes((current) => [note, ...current])
        selectNote(note)
    }

    function saveNote() {
        setNotes((current) => current.map((note) => note.id === selectedId ? { ...note, body, updated: 'Saved just now' } : note))
    }

    return (
        <div className="screen-page notes-page">
            <div className="screen-heading"><div><span className="section-kicker">THOUGHTS WORTH KEEPING</span><h1>Book notes</h1><p>Save the passages and ideas you want to carry with you.</p></div><button className="button button-primary" type="button" onClick={createNote}><Plus size={16} /> New note</button></div>
            <div className="notes-workspace">
                <aside className="notes-sidebar">
                    <div className="notes-side-heading"><div><strong>All notes</strong><span>{notes.length} notes</span></div><button className="quiet-icon" type="button" aria-label="Note options"><ChevronDown size={16} /></button></div>
                    <label className="field-search notes-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your notes" aria-label="Search notes" /></label>
                    <div className="notes-filters"><button className="note-filter selected" type="button"><FileText size={14} /> All notes <span>{notes.length}</span></button><button className="note-filter" type="button"><Hash size={14} /> Favorite passages</button></div>
                    <div className="notes-list">
                        {visibleNotes.map((note) => <button className={`note-list-item${selectedId === note.id ? ' chosen' : ''}`} key={note.id} type="button" onClick={() => selectNote(note)}><span className="note-list-book"><BookOpen size={15} /></span><span className="note-list-copy"><strong>{note.title}</strong><span>{note.book}</span><small><Clock3 size={11} /> {note.updated}</small></span><ChevronRight size={14} className="note-chevron" /></button>)}
                        {visibleNotes.length === 0 && <div className="notes-empty">No matching notes yet.</div>}
                    </div>
                    <button className="notes-add-inline" type="button" onClick={createNote}><Plus size={14} /> Create a note</button>
                </aside>

                <section className="note-editor">
                    <div className="note-editor-top"><span className="note-book-label"><BookOpen size={14} /> {selectedNote.book} <ChevronDown size={13} /></span><div className="note-editor-actions"><span className="saved-status"><Check size={13} /> All changes saved</span><button className="quiet-icon" type="button" aria-label="Share note"><Share2 size={16} /></button><button className="quiet-icon" type="button" aria-label="More note options"><ChevronDown size={16} /></button></div></div>
                    <input className="note-title-input" value={selectedNote.title} aria-label="Note title" onChange={(event) => setNotes((current) => current.map((note) => note.id === selectedId ? { ...note, title: event.target.value } : note))} />
                    <div className="note-meta"><span>From <strong>{selectedNote.author || 'your reading journal'}</strong></span><span className="note-meta-dot" /><span>Updated {selectedNote.updated}</span></div>
                    <div className="note-tag-row">{selectedNote.tags.map((tag) => <span className="note-tag" key={tag}><Hash size={11} /> {tag}</span>)}<button className="add-tag-button" type="button"><Plus size={13} /> Add tag</button></div>
                    <div className="note-quote"><span className="quote-mark">“</span><span>A thought from your reading, ready to stay with you.</span><Sparkles size={15} /></div>
                    <textarea className="note-body-input" value={body} onChange={(event) => setBody(event.target.value)} aria-label="Note content" placeholder="Write what stood out to you..." />
                    <div className="note-editor-footer"><span><FileText size={13} /> Private to you</span><button className="button button-primary" type="button" onClick={saveNote}>Save note</button></div>
                </section>
            </div>
        </div>
    )
}

export default BookNotes
