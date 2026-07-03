import { NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="header__logo" aria-label="Accueil Kasa">
        <Logo />
      </NavLink>

      <nav className="header__nav">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? 'header__link active' : 'header__link')}
        >
          Accueil
        </NavLink>
        <NavLink
          to="/a-propos"
          className={({ isActive }) => (isActive ? 'header__link active' : 'header__link')}
        >
          A Propos
        </NavLink>
      </nav>
    </header>
  )
}
