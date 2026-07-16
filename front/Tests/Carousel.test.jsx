import { render, screen, fireEvent } from '@testing-library/react'
import Carousel from '../src/components/Carousel.jsx'

const PICTURES = ['photo-a.jpg', 'photo-b.jpg', 'photo-c.jpg']

// Carousel : composant AVEC state (index de l'image courante).
describe('Carousel', () => {
  test('affiche la première image au démarrage', () => {
    render(<Carousel pictures={PICTURES} title="Logement" />)
    expect(screen.getByRole('img')).toHaveAttribute('src', 'photo-a.jpg')
    expect(screen.getByText('1/3')).toBeInTheDocument()
  })

  test('affiche flèches + compteur quand il y a plusieurs images', () => {
    render(<Carousel pictures={PICTURES} title="Logement" />)
    expect(screen.getByLabelText('Photo précédente')).toBeInTheDocument()
    expect(screen.getByLabelText('Photo suivante')).toBeInTheDocument()
  })

  test('« suivant » passe à l’image suivante', () => {
    render(<Carousel pictures={PICTURES} title="Logement" />)
    fireEvent.click(screen.getByLabelText('Photo suivante'))
    expect(screen.getByRole('img')).toHaveAttribute('src', 'photo-b.jpg')
    expect(screen.getByText('2/3')).toBeInTheDocument()
  })

  test('depuis la dernière image, « suivant » revient à la première (boucle)', () => {
    render(<Carousel pictures={PICTURES} title="Logement" />)
    const next = screen.getByLabelText('Photo suivante')
    fireEvent.click(next)
    fireEvent.click(next)
    fireEvent.click(next)
    expect(screen.getByRole('img')).toHaveAttribute('src', 'photo-a.jpg')
    expect(screen.getByText('1/3')).toBeInTheDocument()
  })

  test('depuis la première image, « précédent » va à la dernière (boucle)', () => {
    render(<Carousel pictures={PICTURES} title="Logement" />)
    fireEvent.click(screen.getByLabelText('Photo précédente'))
    expect(screen.getByRole('img')).toHaveAttribute('src', 'photo-c.jpg')
    expect(screen.getByText('3/3')).toBeInTheDocument()
  })

  test('depuis une image intermédiaire, « précédent » recule d’une image', () => {
    render(<Carousel pictures={PICTURES} title="Logement" />)
    fireEvent.click(screen.getByLabelText('Photo suivante')) // → photo-b (index 1)
    fireEvent.click(screen.getByLabelText('Photo précédente')) // → photo-a (index 0)
    expect(screen.getByRole('img')).toHaveAttribute('src', 'photo-a.jpg')
    expect(screen.getByText('1/3')).toBeInTheDocument()
  })

  test('une seule image : ni flèches ni compteur', () => {
    render(<Carousel pictures={['solo.jpg']} title="Logement" />)
    expect(screen.queryByLabelText('Photo suivante')).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Photo précédente')).not.toBeInTheDocument()
    expect(screen.queryByText('1/1')).not.toBeInTheDocument()
  })

  test('aucune image : ne rend rien', () => {
    const { container } = render(<Carousel pictures={[]} title="Logement" />)
    expect(container).toBeEmptyDOMElement()
  })

  test('prop pictures absente : ne rend rien (pas de crash)', () => {
    const { container } = render(<Carousel title="Logement" />)
    expect(container).toBeEmptyDOMElement()
  })
})
