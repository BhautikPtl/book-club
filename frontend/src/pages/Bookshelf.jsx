import { useMemo, useState } from 'react'
import { BookOpen, Check, ChevronDown, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'

const books = [
    { title: 'The Midnight Library', author: 'Matt Haig', cover: 'OL29484136M', category: 'Fiction', status: 'Reading', progress: 68, tone: 'book-tone-lilac' },
    { title: 'Atomic Habits', author: 'James Clear', cover: 'OL27258M', category: 'Personal Growth', status: 'Reading', progress: 42, tone: 'book-tone-mint' },
    { title: 'Educated', author: 'Tara Westover', cover: 'OL20087966M', category: 'Memoir', status: 'Reading', progress: 24, tone: 'book-tone-peach' },
    { title: 'The Alchemist', author: 'Paulo Coelho', cover: 'OL1017798M', category: 'Fiction', status: 'Finished', progress: 100, tone: 'book-tone-gold' },
    { title: 'Sapiens', author: 'Yuval Noah Harari', cover: 'OL17327085M', category: 'Nonfiction', status: 'Want to read', progress: 0, tone: 'book-tone-blue' },
    { title: 'Where the Crawdads Sing', author: 'Delia Owens', cover: 'OL27340468M', category: 'Fiction', status: 'Finished', progress: 100, tone: 'book-tone-rose' },
    { title: 'Crying in H Mart', author: 'Michelle Zauner', cover: 'OL23255305M', category: 'Memoir', status: 'Want to read', progress: 0, tone: 'book-tone-green' },
    { title: 'Maybe You Should Talk to Someone', author: 'Lori Gottlieb', cover: 'OL27296994M', category: 'Personal Growth', status: 'Finished', progress: 100, tone: 'book-tone-yellow' },
]

const filters = ['All books', 'Reading', 'Want to read', 'Finished']

function Bookshelf() {
    const [activeFilter, setActiveFilter] = useState('All books')
    const [search, setSearch] = useState('')
    const visibleBooks = useMemo(() => books.filter((book) => {
        const matchesFilter = activeFilter === 'All books' || book.status === activeFilter
        const matchesSearch = `${book.title} ${book.author}`.toLowerCase().includes(search.toLowerCase())
        return matchesFilter && matchesSearch
    }), [activeFilter, search])

    return (
        <div className="screen-page bookshelf-page">
            <div className="screen-heading">
                <div><span className="section-kicker">YOUR PERSONAL LIBRARY</span><h1>My bookshelf</h1><p>Every story you’re reading, finished, or saving for later.</p></div>
                <Link className="button button-primary" to="/books/new"><Plus size={16} /> Add a book</Link>
            </div>

            <div className="library-summary">
                <div className="library-summary-icon"><BookOpen size={20} /></div>
                <div><strong>12 books</strong><span>in your reading collection</span></div>
                <div className="summary-divider" />
                <span className="summary-stat"><i className="status-dot dot-reading" /> 3 reading</span>
                <span className="summary-stat"><i className="status-dot dot-finished" /> 5 finished</span>
                <span className="summary-stat"><i className="status-dot dot-later" /> 4 to read</span>
            </div>

            <div className="library-toolbar">
                <div className="filter-tabs" role="tablist" aria-label="Filter books">
                    {filters.map((filter) => <button key={filter} type="button" role="tab" aria-selected={activeFilter === filter} className={`filter-tab${activeFilter === filter ? ' selected' : ''}`} onClick={() => setActiveFilter(filter)}>{filter}<span>{filter === 'All books' ? '12' : filter === 'Reading' ? '3' : filter === 'Finished' ? '5' : '4'}</span></button>)}
                </div>
                <div className="library-tools">
                    <label className="field-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a book" aria-label="Search your bookshelf" /></label>
                    <button type="button" className="select-button"><SlidersHorizontal size={15} /> Filter <ChevronDown size={14} /></button>
                </div>
            </div>

            <div className="bookshelf-grid">
                {visibleBooks.map((book) => <article className="shelf-book" key={book.title}>
                    <div className={`shelf-cover-frame ${book.tone}`}><img src={`https://covers.openlibrary.org/b/olid/${book.cover}-L.jpg`} alt={`${book.title} cover`} loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />{book.status === 'Finished' && <span className="finished-mark"><Check size={13} /></span>}</div>
                    <div className="shelf-book-detail"><span className="book-category">{book.category}</span><h2>{book.title}</h2><p>{book.author}</p>
                        {book.status === 'Reading' ? <><div className="shelf-progress-label"><span>{book.progress}% read</span><span>{Math.round(book.progress * 3.2)} / 320 pages</span></div><div className="progress-track"><span style={{ width: `${book.progress}%` }} /></div></> : <span className={`book-status ${book.status === 'Finished' ? 'status-complete' : 'status-saved'}`}>{book.status}</span>}
                    </div>
                </article>)}
                {visibleBooks.length === 0 && <div className="empty-result"><BookOpen size={22} /><strong>No books match that search</strong><span>Try a different title or author.</span></div>}
            </div>
        </div>
    )
}

export default Bookshelf
