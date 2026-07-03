export default function Logo({ variant = 'primary' }) {
  if (variant === 'light') {
    return <img src="/LOGOFooter.svg" alt="Kasa" className="logo logo--footer" />
  }

  return (
    <picture>
      <source media="(max-width: 1024px)" srcSet="/LOGOMobile.svg" />
      <img src="/LOGO.svg" alt="Kasa" className="logo" />
    </picture>
  )
}
