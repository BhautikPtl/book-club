import { useEffect, useState } from 'react'
import { ArrowLeft, BookOpen, Check, ChevronDown, FileText, ImagePlus, Upload, X } from 'lucide-react'
import { Link } from 'react-router-dom'

function AddBook() {
    const [bookTitle, setBookTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [genre, setGenre] = useState('Fiction')
    const [status, setStatus] = useState('Reading')
    const [ebook, setEbook] = useState(null)
    const [cover, setCover] = useState(null)
    const [coverUrl, setCoverUrl] = useState('')
    const [saved, setSaved] = useState(false)

    useEffect(() => {
        if (!cover) {
            setCoverUrl('')
            return undefined
        }
        const url = URL.createObjectURL(cover)
        setCoverUrl(url)
        return () => URL.revokeObjectURL(url)
    }, [cover])

    function submitBook(event) {
        event.preventDefault()
        setSaved(true)
    }

    function updateFile(event, setter) {
        setter(event.target.files?.[0] ?? null)
        setSaved(false)
    }

    return (
        <div className="screen-page add-book-page">
            <Link to="/books" className="back-link"><ArrowLeft size={15} /> Back to bookshelf</Link>
            <div className="screen-heading add-book-heading"><div><span className="section-kicker">GIVE A STORY A HOME</span><h1>Add a new book</h1><p>Add a title to your shelf and keep your reading in one place.</p></div></div>
            <form className="add-book-layout" onSubmit={submitBook}>
                <section className="add-book-form panel">
                    <div className="form-section-title"><span className="form-step">01</span><div><h2>Book details</h2><p>Start with the details on the cover.</p></div></div>
                    <label className="form-field"><span>Book title <i>*</i></span><input required value={bookTitle} onChange={(event) => { setBookTitle(event.target.value); setSaved(false) }} placeholder="e.g. The Midnight Library" /></label>
                    <label className="form-field"><span>Author <i>*</i></span><input required value={author} onChange={(event) => { setAuthor(event.target.value); setSaved(false) }} placeholder="e.g. Matt Haig" /></label>
                    <div className="form-field-row"><label className="form-field"><span>Genre</span><span className="select-wrap"><select value={genre} onChange={(event) => setGenre(event.target.value)}><option>Fiction</option><option>Memoir</option><option>Nonfiction</option><option>Personal Growth</option><option>Fantasy</option><option>Other</option></select><ChevronDown size={15} /></span></label><label className="form-field"><span>Reading status</span><span className="select-wrap"><select value={status} onChange={(event) => setStatus(event.target.value)}><option>Reading</option><option>Want to read</option><option>Finished</option></select><ChevronDown size={15} /></span></label></div>
                    <label className="form-field"><span>Short note <small>Optional</small></span><textarea rows={3} placeholder="What made you pick up this book?" /></label>
                    <div className="form-divider" />
                    <div className="form-section-title"><span className="form-step">02</span><div><h2>Cover and ebook</h2><p>Bring your own files, or add them later.</p></div></div>
                    <div className="upload-options">
                        <div className="cover-upload"><div className="cover-preview">{coverUrl ? <img src={coverUrl} alt="Selected book cover" /> : <div><ImagePlus size={21} /><span>Cover</span></div>}</div><label className="upload-small-label">{cover ? cover.name : 'Upload cover'}<input type="file" accept="image/*" onChange={(event) => updateFile(event, setCover)} /></label></div>
                        <label className={`ebook-drop${ebook ? ' has-file' : ''}`}><input type="file" accept=".pdf,.epub,application/pdf,application/epub+zip" onChange={(event) => updateFile(event, setEbook)} />{ebook ? <><span className="drop-icon"><FileText size={20} /></span><span className="drop-copy"><strong>{ebook.name}</strong><small>{(ebook.size / 1024 / 1024).toFixed(1)} MB · Ready to add</small></span><button className="remove-file" type="button" aria-label="Remove ebook" onClick={(event) => { event.preventDefault(); event.stopPropagation(); setEbook(null) }}><X size={15} /></button></> : <><span className="drop-icon"><Upload size={19} /></span><span className="drop-copy"><strong>Upload an ebook</strong><small>PDF or EPUB, up to 25 MB</small></span><span className="browse-file">Browse</span></>}</label>
                    </div>
                    {saved && <div className="form-success"><Check size={16} /><span><strong>{bookTitle}</strong> was added to your {status.toLowerCase()} shelf.</span></div>}
                    <div className="form-actions"><Link className="button cancel-button" to="/books">Cancel</Link><button className="button button-primary" type="submit"><BookOpen size={15} /> Add to bookshelf</button></div>
                </section>
                <aside className="book-preview-panel"><span className="section-kicker">YOUR BOOK PREVIEW</span><div className="large-cover-preview">{coverUrl ? <img src={coverUrl} alt="Book cover preview" /> : <div className="preview-book-art"><BookOpen size={38} /><span>Your cover<br />will appear here</span></div>}</div><span className="preview-genre">{genre}</span><h2>{bookTitle || 'Your new book'}</h2><p>{author || 'Author name'}</p><div className="preview-status"><span className={`status-dot ${status === 'Reading' ? 'dot-reading' : status === 'Finished' ? 'dot-finished' : 'dot-later'}`} /> {status}</div></aside>
            </form>
        </div>
    )
}

export default AddBook
