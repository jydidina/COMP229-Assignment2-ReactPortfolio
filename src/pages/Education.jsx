/**
 * Education page — dates + qualification + institution.
 */
const QUALIFICATIONS = [
  {
    year: '2024 — 2027',
    degree: 'Diploma in Computer Science',
    school: 'Suzhou Centennial College',
    note: 'Web & mobile application development stream',
  },
  {
    year: '2024 — 2026',
    degree: 'Core COMP Coursework',
    school: 'COMP214 · 225 · 228 · 229',
    note: 'Databases · Software Engineering · Java · Web Application Development',
  },
  {
    year: '2026',
    degree: 'Self‑Directed Study',
    school: 'AI‑Assisted Development',
    note: 'Cursor & TRAE workflows, spec‑driven development, clean‑code practice',
  },
]

function Education() {
  return (
    <section>
      <div className="eyebrow">Education &amp; Qualifications</div>
      <h1 className="page-title">Where I&apos;ve studied.</h1>
      <p className="page-sub">Every qualification and course — in one clean timeline.</p>

      <table className="neon-table">
        <thead>
          <tr>
            <th>Years</th>
            <th>Qualification</th>
            <th>Institution</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {QUALIFICATIONS.map((q) => (
            <tr key={q.year}>
              <td className="year">{q.year}</td>
              <td style={{ color: 'var(--white)' }}>{q.degree}</td>
              <td>{q.school}</td>
              <td>{q.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default Education