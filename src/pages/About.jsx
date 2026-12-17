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
          <p className="bio__role">Computer Science Student &amp; Front‑End Developer</p>
          <p className="bio__id">Student ID · 2024111534</p>
          <p className="bio__text">
            I&apos;m in my third year of the Computer Science diploma at Suzhou Centennial
            College, studying web and mobile application development. Most of my work is
            React on the front end with Node, Express and MongoDB underneath — the same
            stack I used to build the marketplace and the login system in my projects page.
          </p>
          <p className="bio__text">
            Alongside the web stack I study databases (COMP214), software engineering with
            UML (COMP225) and Java desktop development with JavaFX and JDBC (COMP228).
            I write everything down as I go: every repository here ships with a README, a
            run book and screenshots of the working build.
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