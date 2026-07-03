import { useEffect, useState } from 'react'
import Banner from '../components/Banner.jsx'
import PropertyCard from '../components/PropertyCard.jsx'

const API_URL = 'http://localhost:8080/api/properties'
const HOME_BANNER = '/banner-home.jpg'

export default function Home() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let mounted = true

    async function loadProperties() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error('Impossible de charger les logements')
        }
        const data = await response.json()
        if (mounted) {
          setProperties(data)
        }
      } catch {
        if (mounted) {
          setError(true)
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadProperties()

    return () => {
      mounted = false
    }
  }, [])

  return (
    <main className="page page--home">
      <Banner image={HOME_BANNER} title="Chez vous, partout et ailleurs" />

      {loading && <p className="status">Chargement des logements…</p>}
      {error && (
        <p className="status status--error">
          Une erreur est survenue lors du chargement des logements.
        </p>
      )}

      {!loading && !error && (
        <section className="card-grid">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </section>
      )}
    </main>
  )
}
