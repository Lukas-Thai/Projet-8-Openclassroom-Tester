import { Link } from 'react-router-dom'

export default function PropertyCard({ property }) {
  return (
    <Link to={`/logement/${property.id}`} className="card">
      <img
        className="card__img"
        src={property.cover}
        alt={property.title}
        loading="lazy"
      />
      <span className="card__title">{property.title}</span>
    </Link>
  )
}
