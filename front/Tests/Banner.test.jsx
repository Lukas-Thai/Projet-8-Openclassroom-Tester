import { render, screen } from '@testing-library/react'
import Banner from '../src/components/Banner.jsx'

// Banner : composant SANS state → on vérifie le rendu selon les props.
describe('Banner', () => {
  test('affiche le titre quand la prop title est fournie', () => {
    render(<Banner image="/photo.jpg" title="Chez vous, partout et ailleurs" />)
    expect(
      screen.getByRole('heading', { name: 'Chez vous, partout et ailleurs' })
    ).toBeInTheDocument()
  })

  test('ajoute la classe overlay quand il y a un titre', () => {
    const { container } = render(<Banner image="/photo.jpg" title="Titre" />)
    expect(container.querySelector('.banner')).toHaveClass('banner--overlay')
  })

  test('sans prop title : aucun titre et pas d’overlay', () => {
    const { container } = render(<Banner image="/photo.jpg" />)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(container.querySelector('.banner')).not.toHaveClass('banner--overlay')
  })

  test('applique l’image reçue en fond', () => {
    const { container } = render(<Banner image="/banner-home.jpg" />)
    const banner = container.querySelector('.banner')
    expect(banner.style.backgroundImage).toContain('/banner-home.jpg')
  })
})
