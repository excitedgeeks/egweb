import './About.css'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__badge panel" aria-hidden="true">
          <span className="about__badge-text">!</span>
        </div>
        <div className="about__copy">
          <p className="section-label">Who We Are</p>
          <h2 className="section-title">A Think Tank Fueled by Genuine Enthusiasm</h2>
          <p className="section-body">
            Excited Geeks is a passion-driven research collective. We&apos;re not a
            company selling a product, a consultancy pitching a service, or an
            institution publishing peer-reviewed papers. We&apos;re a group of curious
            minds who find the intersection of Artificial Intelligence and Knowledge
            Management genuinely, irresistibly fascinating — and we can&apos;t stop
            thinking about it.
          </p>
          <p className="section-body about__body2">
            We explore ideas because we love exploring ideas. Simple as that.
          </p>
        </div>
      </div>
    </section>
  )
}
