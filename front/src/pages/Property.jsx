import { useEffect, useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import Carousel from '../components/Carousel.jsx'
import Rating from '../components/Rating.jsx'
import Collapse from '../components/Collapse.jsx'

const API_URL = 'http://localhost:8080/api/properties'

export default function Property() {
  const { id } = useParams()
  const [property, setProperty] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let mounted = true

    async function loadProperty() {
      try {
        const response = await fetch(`${API_URL}/${id}`)
        if (!response.ok) {
          throw new Error('Logement introuvable')
        }
        const data = await response.json()
        if (mounted) {
          setProperty(data)
          setStatus('ready')
        }
      } catch {
        if (mounted) {
          setStatus('error')
        }
      }
    }

    loadProperty()

    return () => {
      mounted = false
    }
  }, [id])

  if (status === 'loading') {
    return (
      <main className="page page--property">
        <p className="status">Chargement du logement…</p>
      </main>
    )
  }

  // ID inexistant (ou erreur API) → page 404
  if (status === 'error' || !property) {
    return <Navigate to="/404" replace />
  }

  return (
    <main className="page page--property">
      <Carousel pictures={property.pictures} title={property.title} />

      <div className="property__header">
        <div className="property__info">
          <h1 className="property__title">{property.title}</h1>
          <p className="property__location">{property.location}</p>
          <ul className="property__tags">
            {property.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="property__aside">
          <div className="property__host">
            <span className="property__host-name">{property.host.name}</span>
            <img
              className="property__host-picture"
              src={property.host.picture}
              alt={property.host.name}
            />
          </div>
          <Rating rating={property.rating} />
        </div>
      </div>

      <div className="property__collapses">
        <Collapse title="Description">{property.description}</Collapse>
        <Collapse title="Équipements">
          <ul className="equipments">
            {property.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </div>
    </main>
  )
}
