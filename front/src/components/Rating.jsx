const STARS = [1, 2, 3, 4, 5]

export default function Rating({ rating }) {
  const score = Number(rating)

  return (
    <div className="rating" aria-label={`${score} sur 5 étoiles`}>
      {STARS.map((star) => (
        <svg
          key={star}
          className={`rating__star${star <= score ? ' rating__star--on' : ''}`}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}
