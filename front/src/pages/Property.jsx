import { useParams } from 'react-router-dom'

export default function Property() {
  const { id } = useParams()

  return (
    <main className="page page--property">
      <h1>Logement {id}</h1>
    </main>
  )
}
