/**
 * Services page — short list of services offered.
 */
const SERVICES = [
  { icon: '◆', title: 'Web Development', desc: 'Responsive React & Vite sites with accessible components and clean semantics.' },
  { icon: '◇', title: 'UI / UX Design',  desc: 'Design systems, wireframes and Figma prototypes that translate to production code.' },
  { icon: '✦', title: 'Motion & Interaction', desc: 'Subtle animations, micro‑interactions and page transitions that feel premium.' },
  { icon: '◈', title: 'Mobile Apps',     desc: 'Cross‑platform Flutter apps with a single elegant design language on iOS & Android.' },
  { icon: '❖', title: 'Creative Coding', desc: 'Generative art, shaders and interactive installations for galleries or campaigns.' },
  { icon: '✶', title: 'Consulting',      desc: 'Audits, accessibility reviews, and pairing sessions for teams shipping to production.' },
]

function Services() {
  return (
    <section>
      <div className="eyebrow">Services</div>
      <h1 className="page-title">What I can do for you.</h1>
      <p className="page-sub">Six offerings — from idea to deployed product.</p>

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
