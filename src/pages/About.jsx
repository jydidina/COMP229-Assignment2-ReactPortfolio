/**
 * About page — legal name, avatar, short bio, and PDF resume link.
 */
function About() {
  return (
    <section className="about">
      <div className="eyebrow">About Me</div>
      <h1 className="page-title">A quick introduction.</h1>
      <p className="page-sub">Who I am, what I build, and where you can read more.</p>

      <div className="flex-split">
        {/* ── Avatar / headshot (SVG placeholder with initials) ── */}
        <div className="avatar-wrap">
          <div className="avatar" aria-label="Portrait of DinaJY">
            <span className="avatar__initials">DJ</span>
          </div>
          <div className="avatar__ring" aria-hidden="true" />
        </div>

        {/* ── Bio ── */}
        <div className="bio">
          <h2 className="bio__name">DinaJY</h2>
          <p className="bio__role">Full‑Stack Developer &amp; UI Designer</p>
          <p className="bio__id">Student ID · 2024111534</p>
          <p className="bio__text">
            I&apos;m a Web Application Development student at my university, focused
            on React, responsive design, and motion on the web. I love turning
            fuzzy ideas into crisp, delightful interfaces — whether that&apos;s a
            one‑page portfolio, a dashboard, or a simple winter coat survey.
          </p>
          <p className="bio__text">
            Outside of class, I explore generative art, typography, and how
            technology can make routine things feel a little more magical.
          </p>

          <div style={{ marginTop: 28, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn">
              Download Resume (PDF)
            </a>
            <a href="/contact" className="btn btn--ghost">Get in Touch</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
