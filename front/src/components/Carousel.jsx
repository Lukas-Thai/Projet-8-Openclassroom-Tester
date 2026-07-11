import { useState } from 'react'

export default function Carousel({ pictures, title }) {
  const [index, setIndex] = useState(0)

  if (!pictures || pictures.length === 0) {
    return null
  }

  const goPrevious = () =>
    setIndex((current) => (current === 0 ? pictures.length - 1 : current - 1))

  const goNext = () =>
    setIndex((current) => (current === pictures.length - 1 ? 0 : current + 1))

  const hasControls = pictures.length > 1

  return (
    <section className="carousel">
      <img
        className="carousel__image"
        src={pictures[index]}
        alt={`${title} — photo ${index + 1}`}
      />

      {hasControls && (
        <>
          <button
            type="button"
            className="carousel__arrow carousel__arrow--prev"
            onClick={goPrevious}
            aria-label="Photo précédente"
          >
            ‹
          </button>
          <button
            type="button"
            className="carousel__arrow carousel__arrow--next"
            onClick={goNext}
            aria-label="Photo suivante"
          >
            ›
          </button>
          <span className="carousel__counter">
            {index + 1}/{pictures.length}
          </span>
        </>
      )}
    </section>
  )
}
