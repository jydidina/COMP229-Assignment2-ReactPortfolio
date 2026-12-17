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
        <br /> Digital Artisan
      </h1>
      <p className="page-sub">
        Crafting elegant digital experiences with React, motion, and a splash of neon.
      </p>

      <div className="home__cta">
        <Link to="/about" className="btn">Meet Me</Link>
        <Link to="/projects" className="btn btn--ghost">View Projects</Link>
      </div>

      <div className="mission">
        <div className="section-num">01</div>
        <h2 className="mission__title">Mission Statement</h2>
        <p className="mission__text">
          To build thoughtful, accessible, and beautifully animated interfaces that
          tell a story — where every pixel is intentional, every interaction feels
          alive, and every product leaves its audience smiling.
        </p>
      </div>

      <div className="stats">
        <Stat label="Projects Delivered" value="12+" />
        <Stat label="Years Studying" value="4" />
        <Stat label="Coding Hours" value="∞" />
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
