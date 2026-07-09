import { useState } from 'react'

export default function Collapse({ title, children }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`collapse${open ? ' collapse--open' : ''}`}>
      <button
        type="button"
        className="collapse__header"
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-expanded={open}
      >
        <span className="collapse__title">{title}</span>
        <svg
          className="collapse__chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 15l6-6 6 6" />
        </svg>
      </button>

      <div className="collapse__panel">
        <div className="collapse__inner">
          <div className="collapse__body">{children}</div>
        </div>
      </div>
    </div>
  )
}
