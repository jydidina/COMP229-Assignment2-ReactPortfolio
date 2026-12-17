import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Education from './pages/Education'
import Services from './pages/Services'
import Contact from './pages/Contact'
import './App.css'

/**
 * Portfolio Site — COMP229 Assignment 2
 * Student: DinaJY        ID: 2024111534
 * Route map defined below. Each page lives in src/pages/*.jsx
 * and reuses the neon-pink luxury theme from App.css.
 */
const CURRENT_YEAR = 2026 // 常量避免 JSX 里直接 new Date() 的 purity 警告

function App() {
  const loc = useLocation()

  return (
    <div className="app app--portfolio">
      {/* ── Top Nav + Custom Logo (replicated on every page via Router) ── */}
      <header className="topbar">
        <Link to="/" className="logo" aria-label="Home">
          <span className="logo__mark" aria-hidden="true">DJ</span>
          <span className="logo__name">DinaJY<span className="logo__dot">.</span></span>
        </Link>

        <nav className="nav">
          <NavLink to="/"         current={loc.pathname}>Home</NavLink>
          <NavLink to="/about"    current={loc.pathname}>About</NavLink>
          <NavLink to="/projects" current={loc.pathname}>Projects</NavLink>
          <NavLink to="/education" current={loc.pathname}>Education</NavLink>
          <NavLink to="/services" current={loc.pathname}>Services</NavLink>
          <NavLink to="/contact" current={loc.pathname}>Contact</NavLink>
        </nav>
      </header>

      {/* ── Page routes ── */}
      <main className="app__main">
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/about"     element={<About />} />
          <Route path="/projects"  element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services"  element={<Services />} />
          <Route path="/contact"   element={<Contact />} />
        </Routes>
      </main>

      {/* ── Footer ── */}
      <footer className="foot">
        <span>© {CURRENT_YEAR} DinaJY — COMP229 Portfolio</span>
        <span className="foot__divider">·</span>
        <span>Student ID 2024111534</span>
      </footer>
    </div>
  )
}

/** Tiny nav-link component so each item knows when it is current. */
function NavLink({ to, current, children }) {
  const active = current === to
  return (
    <Link to={to} className={`nav__link ${active ? 'is-current' : ''}`}>
      {children}
    </Link>
  )
}

export default App
