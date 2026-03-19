import './WhatWeAreInto.css'

const topics = [
  {
    emoji: '🤖',
    title: 'Artificial Intelligence',
    body: `We track the fast-moving frontier of AI — large language models, reasoning
    systems, agents, and the fundamental questions about how machines come to
    "know" things. We care less about benchmarks and more about implications.`,
  },
  {
    emoji: '🧠',
    title: 'Knowledge Management',
    body: `How do humans organize, store, retrieve, and share what they know? From
    personal knowledge systems (PKM) to organizational memory, we explore the
    full spectrum of how knowledge gets captured and put to work.`,
  },
  {
    emoji: '⚡',
    title: 'The Intersection',
    body: `The most exciting territory is where AI and Knowledge Management collide.
    How do AI systems represent knowledge? How can they augment human recall and
    reasoning? What happens when machine and human knowledge ecosystems merge?`,
  },
]

export default function WhatWeAreInto() {
  return (
    <section className="section what" id="what-were-into">
      <div className="container">
        <p className="section-label">Our Obsessions</p>
        <h2 className="section-title">What We&apos;re Into</h2>
        <div className="what__cards">
          {topics.map((t) => (
            <article key={t.title} className="what__card panel">
              <div className="what__card-emoji" aria-hidden="true">{t.emoji}</div>
              <h3 className="what__card-title">{t.title}</h3>
              <p className="what__card-body">{t.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
