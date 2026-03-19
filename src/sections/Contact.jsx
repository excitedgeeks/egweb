import './Contact.css'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container contact__inner">
        <p className="section-label">Say Hello</p>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-body">
          We&apos;d love to hear from fellow curious minds. Whether you want to swap
          ideas about AI, geek out over knowledge systems, or just say hi — our
          inbox is open.
        </p>
        <a href="mailto:info@excitedgeeks.com" className="contact__email panel">
          <span className="contact__email-icon" aria-hidden="true">✉</span>
          info@excitedgeeks.com
        </a>
      </div>
    </section>
  )
}
