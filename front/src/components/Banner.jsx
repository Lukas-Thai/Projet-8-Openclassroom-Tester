export default function Banner({ image, title }) {
  return (
    <section
      className={`banner${title ? ' banner--overlay' : ''}`}
      style={{ backgroundImage: `url(${image})` }}
    >
      {title && <h1 className="banner__title">{title}</h1>}
    </section>
  )
}
