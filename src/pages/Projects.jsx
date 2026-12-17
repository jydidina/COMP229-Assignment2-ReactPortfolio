import marketImg from '../assets/project-marketplace.png'
import authImg from '../assets/project-auth.png'
import portfolioImg from '../assets/project-portfolio.png'

/**
 * Projects page — real COMP229 work with screenshot, role, stack and outcome.
 */
const PROJECTS = [
  {
    tag: 'Node · Express · MongoDB',
    title: 'COMP229 Marketplace',
    role: 'Solo Developer',
    outcome:
      'Full‑stack product catalogue built for Assignment 3: Express routes, Mongoose models and server‑rendered EJS views, with product create, read, update and delete flows running against a MongoDB database.',
    img: marketImg,
    link: 'https://github.com/jydidina/COMP229-Assignment4-Marketplace',
  },
  {
    tag: 'Auth · JWT · bcrypt',
    title: 'Login / Logout with JWT',
    role: 'Solo Developer',
    outcome:
      'Assignment 4 rebuilds the marketplace on top of a real auth layer: bcrypt password hashing, HS256 tokens carrying a jti claim, middleware that verifies the signature and a revocation list, plus a TTL index that retires expired tokens automatically. Twelve automated checks cover the whole flow.',
    img: authImg,
    link: 'https://github.com/jydidina/COMP229-Assignment4-Marketplace',
  },
  {
    tag: 'React · Vite · Router',
    title: 'This Portfolio',
    role: 'Designer & Developer',
    outcome:
      'Assignment 2 itself — six routed pages sharing one neon theme, a controlled contact form with validation, and a downloadable PDF resume, built with React 18, Vite 4 and React Router 6.',
    img: portfolioImg,
    link: 'https://github.com/jydidina/COMP229-Assignment2-ReactPortfolio',
  },
]

function Projects() {
  return (
    <section>
      <div className="eyebrow">Selected Work</div>
      <h1 className="page-title">Things I&apos;ve built.</h1>
      <p className="page-sub">Course projects, shipped and documented — each one taught me something new.</p>

      <div className="grid-3">
        {PROJECTS.map((p) => (
          <article className="card" key={p.title}>
            <img className="card__img" src={p.img} alt={`${p.title} screenshot`} loading="lazy" />
            <div className="card__body">
              <div className="card__tag">{p.tag}</div>
              <h3 className="card__title">{p.title}</h3>
              <p className="card__desc">
                <strong style={{ color: 'var(--white)', fontWeight: 500 }}>Role — {p.role}.</strong>
                <br />
                {p.outcome}
              </p>
              <a
                className="card__link"
                href={p.link}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--neon)', fontSize: '0.9rem', letterSpacing: '0.08em' }}
              >
                View source →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects