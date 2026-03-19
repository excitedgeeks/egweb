import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <img src="/eglogo-large.png" alt="Excited Geeks" className="footer__logo" />
        <p className="footer__copy">
          &copy; {year} Excited Geeks &mdash; Chasing Big Ideas at the Speed of Curiosity
        </p>
      </div>
    </footer>
  )
}
