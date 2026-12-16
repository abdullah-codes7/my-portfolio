import { useState } from 'react'
import './Bookshelf.css'

const IMG = 'https://akoder.xyz/images/books'
const BOOKS = [
  { id: 'atomic-habits', title: 'Atomic Habits', author: 'James Clear', h: 252, w: 28 },
  { id: '48-laws-of-power', title: 'The 48 Laws of Power', author: 'Robert Greene', h: 277, w: 53 },
  { id: 'shoe-dog', title: 'Shoe Dog', author: 'Phil Knight', h: 257, w: 35 },
  { id: 'book-of-elon', title: 'The Book of Elon', author: 'Eric Jorgenson', h: 257, w: 34 },
  { id: 'steve-jobs', title: 'Steve Jobs', author: 'Walter Isaacson', h: 276, w: 43 },
  { id: 'subtle-art', title: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', h: 232, w: 32 },
  { id: 'psychology-of-money', title: 'The Psychology of Money', author: 'Morgan Housel', h: 247, w: 31 },
  { id: 'meditations', title: 'Meditations', author: 'Marcus Aurelius', h: 247, w: 33 },
  { id: 'if-anyone-builds-it', title: 'If Anyone Builds It, Everyone Dies', author: 'Eliezer Yudkowsky', h: 247, w: 33 },
  { id: 'habit-of-winning', title: 'The Habit of Winning', author: 'Prakash Iyer', h: 247, w: 26 },
]

function Bookshelf() {
  const [openId, setOpenId] = useState('48-laws-of-power')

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
                style={{ height: book.h, width: open ? Math.round(book.h * 0.68) : book.w }}
                aria-pressed={open}
                aria-label={`${book.title} by ${book.author}`}
                onClick={() => setOpenId(open ? null : book.id)}
              >
                <img src={`${IMG}/${book.id}-spine.webp`} alt="" className="shelf-img shelf-spine-img" loading="eager" />
                <img src={`${IMG}/${book.id}.webp`} alt={`${book.title} by ${book.author}`} className="shelf-img shelf-cover-img" loading="eager" />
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
