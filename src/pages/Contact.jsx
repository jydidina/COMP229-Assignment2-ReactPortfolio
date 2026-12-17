import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Contact page —
 *   • A contact‑info panel (email / phone / location / GitHub)
 *   • An interactive form that collects firstName, lastName, phone, email, message
 *     and then redirects back to the Home page.
 */
function Contact() {
  const navigate = useNavigate()

  // Controlled form state — exactly what a React form is for.
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  })

  // A tiny confirmation state so the user sees something before we redirect.
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // 1. Capture the information (store it + log it for development).
    console.log('Contact form submitted →', form)
    // 2. Brief confirmation feedback, then…
    setSubmitted(true)
    // 3. …redirect to the Home page, as required by the assignment spec.
    setTimeout(() => navigate('/'), 1400)
  }

  return (
    <section>
      <div className="eyebrow">Get in Touch</div>
      <h1 className="page-title">Let&apos;s build something neon.</h1>
      <p className="page-sub">Project, question or just saying hi — drop a line.</p>

      <div className="flex-split">
        {/* ── Info panel ── */}
        <aside className="contact-panel" aria-label="Contact information">
          <h2 className="panel-title">Contact Information</h2>
          <InfoRow label="Name"         value="DinaJY" />
          <InfoRow label="Email"        value="2864558612@qq.com" link="mailto:2864558612@qq.com" />
          <InfoRow label="Location"     value="Suzhou, Jiangsu · China" />
          <InfoRow label="GitHub"       value="github.com/jydidina" link="https://github.com/jydidina" />
          <InfoRow label="Program"      value="COMP229 · Web Application Development" />
          <InfoRow label="Student ID"   value="2024111534" />
        </aside>

        {/* ── Interactive form ── */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="grid-2-form">
            <div>
              <label className="field-label" htmlFor="firstName">First Name</label>
              <input
                id="firstName" name="firstName" type="text"
                className="neon-input"
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="lastName">Last Name</label>
              <input
                id="lastName" name="lastName" type="text"
                className="neon-input"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="grid-2-form">
            <div>
              <label className="field-label" htmlFor="phone">Contact Number</label>
              <input
                id="phone" name="phone" type="tel"
                className="neon-input"
                value={form.phone}
                onChange={handleChange}
                placeholder="+86 …"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="email">Email Address</label>
              <input
                id="email" name="email" type="email"
                className="neon-input"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label className="field-label" htmlFor="message">Message</label>
            <textarea
              id="message" name="message"
              className="neon-input neon-input--textarea"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
              placeholder="Tell me a little about your project…"
            />
          </div>

          <button type="submit" className="btn" style={{ width: '100%', marginTop: 8 }}>
            {submitted ? 'Thank you — redirecting…' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  )
}

function InfoRow({ label, value, link }) {
  return (
    <div className="info-row">
      <span className="info-row__label">{label}</span>
      {link ? (
        <a href={link} target="_blank" rel="noreferrer" className="info-row__value">
          {value}
        </a>
      ) : (
        <span className="info-row__value">{value}</span>
      )}
    </div>
  )
}

export default Contact
