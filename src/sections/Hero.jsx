import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__burst-bg" aria-hidden="true" />
      <div className="hero__content">
        <img
          src="/eglogo-large.png"
          alt="Excited Geeks logo"
          className="hero__logo"
        />
        <div className="hero__text">
          <p className="hero__eyebrow">AI &amp; Knowledge Management</p>
          <h1 className="hero__headline">
            Chasing Big Ideas<br />at the Speed of Curiosity
          </h1>
          <p className="hero__sub">
            We&apos;re a passion-driven think tank obsessively exploring the
            frontiers of Artificial Intelligence and Knowledge Management —
            because this stuff is genuinely thrilling.
          </p>
          <a href="#about" className="hero__cta">
            Find Out More
          </a>
        </div>
      </div>
      <div className="hero__scroll-hint" aria-hidden="true">↓</div>
    </section>
  )
}
