import { useState } from 'react'
import './Bookshelf.css'

const BOOKS = [
  { id: 'atomic-habits', title: 'Atomic Habits', author: 'James Clear', bg: '#f4f1ea', fg: '#22201c', h: 252, w: 38, isbn: '9780735211292' },
  { id: 'power', title: 'The 48 Laws of Power', author: 'Robert Greene', bg: '#232a7a', fg: '#e8c97a', h: 282, w: 52, isbn: '9780140280197' },
  { id: 'shoe-dog', title: 'Shoe Dog', author: 'Phil Knight', bg: '#111111', fg: '#f59e0b', h: 262, w: 40, isbn: '9781501135927' },
  { id: 'elon', title: 'The Book of Elon', author: 'Eric Jorgenson', bg: '#d9043d', fg: '#ffffff', h: 272, w: 42, isbn: '9781732265171' },
  { id: 'steve-jobs', title: 'Steve Jobs', author: 'Walter Isaacson', bg: '#fafafa', fg: '#111111', h: 292, w: 56, isbn: '9781451648539' },
  { id: 'subtle-art', title: 'The Subtle Art of Not Giving a F*ck', spine: 'Subtle Art', author: 'Mark Manson', bg: '#ff5a00', fg: '#111111', h: 242, w: 44, isbn: '9780062457714' },
  { id: 'psychology-money', title: 'The Psychology of Money', spine: 'Psychology of Money', author: 'Morgan Housel', bg: '#f7f5ef', fg: '#1d5c43', h: 258, w: 42, isbn: '9780857197689' },
  { id: 'meditations', title: 'Meditations', author: 'Marcus Aurelius', bg: '#161212', fg: '#e7d8c9', h: 262, w: 44, isbn: '9780812968255' },
  { id: 'anyone-builds', title: 'If Anyone Builds It, Everyone Dies', spine: 'If Anyone Builds It', author: 'Eliezer Yudkowsky', bg: '#101010', fg: '#f2f2f2', h: 262, w: 40, isbn: '9780316568917' },
  { id: 'habit-winning', title: 'The Habit of Winning', author: 'Prakash Iyer', bg: '#fbfaf6', fg: '#e0a800', h: 262, w: 40, isbn: '9780143067845' },
]

function Bookshelf() {
  const [openId, setOpenId] = useState(null)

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
                {open ? (
                  <span className="shelf-cover">
                    <img
                      src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`}
                      alt={`${book.title} by ${book.author} — original cover`}
                      className="shelf-cover-img"
                      loading="lazy"
                      onError={(e) => { e.currentTarget.style.display = 'none' }}
                    />
                    <span className="shelf-cover-author">{book.author}</span>
                    <span className="shelf-cover-title">{book.title}</span>
                  </span>
                ) : (
                  <span className="shelf-spine">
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
