import { render, screen, fireEvent } from '@testing-library/react'
import Collapse from '../src/components/Collapse.jsx'

// Collapse : composant AVEC state (ouvert / fermé).
describe('Collapse', () => {
  test('affiche le titre et le contenu', () => {
    render(<Collapse title="Description">Un joli logement</Collapse>)
    expect(screen.getByText('Description')).toBeInTheDocument()
    expect(screen.getByText('Un joli logement')).toBeInTheDocument()
  })

  test('est fermé par défaut', () => {
    const { container } = render(<Collapse title="Description">Contenu</Collapse>)
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
    expect(container.querySelector('.collapse')).not.toHaveClass('collapse--open')
  })

  test('un clic l’ouvre', () => {
    const { container } = render(<Collapse title="Description">Contenu</Collapse>)
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
    expect(container.querySelector('.collapse')).toHaveClass('collapse--open')
  })

  test('un second clic le referme', () => {
    const { container } = render(<Collapse title="Description">Contenu</Collapse>)
    const button = screen.getByRole('button')
    fireEvent.click(button)
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(container.querySelector('.collapse')).not.toHaveClass('collapse--open')
  })
})
