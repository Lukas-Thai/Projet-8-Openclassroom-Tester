import { render } from '@testing-library/react'
import Rating from '../src/components/Rating.jsx'

// Rating : composant SANS state → on vérifie le rendu selon la note reçue.
describe('Rating', () => {
  test('affiche toujours 5 étoiles', () => {
    const { container } = render(<Rating rating="3" />)
    expect(container.querySelectorAll('.rating__star')).toHaveLength(5)
  })

  test('remplit exactement le nombre d’étoiles de la note', () => {
    const { container } = render(<Rating rating="3" />)
    expect(container.querySelectorAll('.rating__star--on')).toHaveLength(3)
  })

  test('note maximale : 5 étoiles pleines', () => {
    const { container } = render(<Rating rating="5" />)
    expect(container.querySelectorAll('.rating__star--on')).toHaveLength(5)
  })

  test('note 0 : aucune étoile pleine', () => {
    const { container } = render(<Rating rating="0" />)
    expect(container.querySelectorAll('.rating__star--on')).toHaveLength(0)
  })

  test('accepte aussi une note numérique (pas seulement une chaîne)', () => {
    const { container } = render(<Rating rating={4} />)
    expect(container.querySelectorAll('.rating__star--on')).toHaveLength(4)
  })
})
