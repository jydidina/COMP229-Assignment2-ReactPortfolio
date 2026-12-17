/**
 * Services page — what I can actually do at this point in the program.
 */
const SERVICES = [
  { icon: '◆', title: 'Front‑End Development', desc: 'React 18 with Vite, routed single‑page apps, reusable components and accessible semantics.' },
  { icon: '◇', title: 'UI & Layout', desc: 'Responsive CSS layouts, design tokens, custom themes and hand‑written SVG assets.' },
  { icon: '✦', title: 'Back‑End APIs', desc: 'Node and Express REST endpoints with clear status codes, JSON errors and request validation.' },
  { icon: '◈', title: 'Databases', desc: 'MongoDB with Mongoose schemas, plus MySQL and Oracle SQL from the COMP214 coursework.' },
  { icon: '❖', title: 'Authentication', desc: 'bcrypt password hashing, JWT issuing and verification, token revocation and cookie handling.' },
  { icon: '✶', title: 'Docs & Testing', desc: 'README run books, screenshot walkthroughs and scripted API checks that print pass or fail per case.' },
]

function Services() {
  return (
    <section>
      <div className="eyebrow">Services</div>
      <h1 className="page-title">What I can do for you.</h1>
      <p className="page-sub">Six things I have actually shipped in coursework — from idea to deployed build.</p>

      <div className="grid-3">
        {SERVICES.map((s) => (
          <div className="service" key={s.title}>
            <div className="hex-icon" aria-hidden="true">{s.icon}</div>
            <h3 className="service__title">{s.title}</h3>
            <p className="service__desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services