import { Link } from 'react-router-dom'

/**
 * Home page — welcome message + Mission Statement + redirect CTAs.
 */
function Home() {
  return (
    <section className="home">
      <div className="eyebrow">Portfolio · 2026</div>
      <h1 className="page-title">
        Dina<span style={{ color: 'var(--neon)', textShadow: '0 0 20px var(--glow)' }}>.</span>
        <br /> Computer Science Student
      </h1>
      <p className="page-sub">
        Building web applications with React, Node and MongoDB — third‑year student at
        Suzhou Centennial College, class of 2027.
      </p>

      <div className="home__cta">
        <Link to="/about" className="btn">Meet Me</Link>
        <Link to="/projects" className="btn btn--ghost">View Projects</Link>
      </div>

      <div className="mission">
        <div className="section-num">01</div>
        <h2 className="mission__title">Mission Statement</h2>
        <p className="mission__text">
          To build thoughtful, accessible interfaces that tell a story — where every
          pixel is intentional, every interaction feels alive, and the code underneath
          stays simple enough for the next person to read.
        </p>
      </div>

      <div className="stats">
        <Stat label="Course Projects" value="4" />
        <Stat label="Public Repos" value="2" />
        <Stat label="Core COMP Courses" value="4" />
      </div>
    </section>
  )
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="stat__value">{value}</div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

export default Home