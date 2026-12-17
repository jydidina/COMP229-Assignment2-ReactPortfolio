/**
 * Projects page — at least 3 projects with image + role + outcome.
 */
const PROJECTS = [
  {
    tag: 'React · UI/UX',
    title: 'Winter Coat Survey',
    role: 'Designer & Developer',
    outcome:
      'A luxury neon‑pink survey form exploring checkbox / select / toggle variants in React. Built as a class exercise that grew into a mini portfolio piece.',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=70',
  },
  {
    tag: 'Full‑Stack · MERN',
    title: 'Atelier Pink E‑Commerce',
    role: 'Frontend Lead',
    outcome:
      'Headless storefront with Stripe checkout, dynamic product pages, and a custom CMS. Reduced page weight by 48% vs the original WordPress build.',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=70',
  },
  {
    tag: 'Creative Coding',
    title: 'Neon Generative Art Lab',
    role: 'Solo Creator',
    outcome:
      'A p5.js playground where viewers tweak parameters in real‑time and download their own posters. 2,400+ unique pieces generated in the first week.',
    img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1000&q=70',
  },
  {
    tag: 'Mobile · Flutter',
    title: 'Habit Tracker',
    role: 'Mobile Developer',
    outcome:
      'Daily habit tracker with streaks, heatmaps, and a minimalist neon dark theme. Offline‑first with local SQLite sync.',
    img: 'https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1000&q=70',
  },
]

function Projects() {
  return (
    <section>
      <div className="eyebrow">Selected Work</div>
      <h1 className="page-title">Things I&apos;ve built.</h1>
      <p className="page-sub">A curated set of recent projects — each one taught me something new.</p>

      <div className="grid-3">
        {PROJECTS.map((p) => (
          <article className="card" key={p.title}>
            <img className="card__img" src={p.img} alt={p.title} loading="lazy" />
            <div className="card__body">
              <div className="card__tag">{p.tag}</div>
              <h3 className="card__title">{p.title}</h3>
              <p className="card__desc">
                <strong style={{ color: 'var(--white)', fontWeight: 500 }}>Role — {p.role}.</strong>
                <br />
                {p.outcome}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
