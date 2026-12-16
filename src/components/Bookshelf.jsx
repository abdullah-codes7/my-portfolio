import { useState } from 'react'
import './Bookshelf.css'

const BOOKS = [
  { id: 'atomic-habits', title: 'Atomic Habits', author: 'James Clear', bg: '#f4f1ea', fg: '#3a352c', h: 252, w: 28, isbn: '9780735211292', spineClass: 'spine-serif' },
  { id: 'power', title: 'The 48 Laws of Power', author: 'Robert Greene', bg: '#232a7a', fg: '#e8c97a', h: 277, w: 53, isbn: '9780140280197', spineClass: 'spine-power', spine: 'P O W E R' },
  { id: 'shoe-dog', title: 'Shoe Dog', author: 'Phil Knight', bg: '#111111', fg: '#f59e0b', h: 257, w: 35, isbn: '9781501135927', spineClass: 'spine-bold' },
  { id: 'elon', title: 'The Book of Elon', author: 'Eric Jorgenson', bg: '#d9043d', fg: '#ffffff', h: 257, w: 34, isbn: '9781544550756', cover: 'https://books.google.com/books/content?id=pEjU0QEACAAJ&printsec=frontcover&img=1&zoom=3', spineClass: 'spine-condensed', spine: 'THE BOOK OF ELON' },
  { id: 'steve-jobs', title: 'Steve Jobs', author: 'Walter Isaacson', bg: '#fafafa', fg: '#111111', h: 276, w: 43, isbn: '9781451648539', spineClass: 'spine-jobs' },
  { id: 'subtle-art', title: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', bg: '#ff5a00', fg: '#111111', h: 232, w: 32, isbn: '9780062457714', spineClass: 'spine-bold', spine: 'SUBTLE ART' },
  { id: 'psychology-money', title: 'The Psychology of Money', author: 'Morgan Housel', bg: '#f7f5ef', fg: '#1d5c43', h: 247, w: 31, isbn: '9780857197689', spineClass: 'spine-serif', spine: 'Psychology of Money' },
  { id: 'meditations', title: 'Meditations', author: 'Marcus Aurelius', bg: '#161212', fg: '#e7d8c9', h: 247, w: 33, isbn: '9780812968255', spineClass: 'spine-serif' },
  { id: 'anyone-builds', title: 'If Anyone Builds It, Everyone Dies', author: 'Eliezer Yudkowsky', bg: '#101010', fg: '#f2f2f2', h: 247, w: 33, isbn: '9780316595643', spineClass: 'spine-small', spine: 'IF ANYONE BUILDS IT' },
  { id: 'habit-winning', title: 'The Habit of Winning', author: 'Prakash Iyer', bg: '#fbfaf6', fg: '#c98f00', h: 247, w: 26, isbn: '9780143068280', spineClass: 'spine-small', spine: 'HABIT OF WINNING' },
]

function Bookshelf() {
  const [openId, setOpenId] = useState('power')

  return (
    <div className="shelf-wrap">
      <p className="shelf-note" aria-hidden="true">
        Books I keep
        <br />
        coming back to
        <svg width="34" height="30" viewBox="0 0 34 30" className="shelf-note-arrow">
          <path d="M30 2 C 26 16, 16 24, 4 25 M4 25 l7 -1 M4 25 l2 -7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </p>

      <div className="shelf-scroll">
        <div className="shelf-row" role="group" aria-label="Bookshelf">
          {BOOKS.map((book) => {
            const open = openId === book.id
            return (
              <button
                key={book.id}
                type="button"
                className={`shelf-book ${open ? 'is-open' : ''}`}
                style={{
                  '--book-bg': book.bg,
                  '--book-fg': book.fg,
                  height: book.h,
                  width: open ? Math.round(book.h * 0.68) : book.w,
                }}
                aria-pressed={open}
                aria-label={`${book.title} by ${book.author}`}
                onClick={() => setOpenId(open ? null : book.id)}
              >
                <span className="shelf-cover">
                  <img
                    src={book.cover || `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`}
                    alt={`${book.title} by ${book.author} — original cover`}
                    className="shelf-cover-img"
                    loading="eager"
                    onLoad={(e) => { if (e.currentTarget.naturalWidth <= 1) e.currentTarget.style.display = 'none' }}
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                  <span className="shelf-cover-author">{book.author}</span>
                  <span className="shelf-cover-title">{book.title}</span>
                </span>
                {!open && (
                  <span className={`shelf-spine ${book.spineClass || ''}`}>
                    <span className="shelf-spine-title">{book.spine || book.title}</span>
                    <span className="shelf-spine-author">{book.author}</span>
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div className="shelf-ledge" aria-hidden="true" />
      </div>
    </div>
  )
}

export default Bookshelf
