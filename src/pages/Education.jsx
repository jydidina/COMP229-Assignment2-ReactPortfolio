/**
 * Education page — dates + degree + institution.
 */
const QUALIFICATIONS = [
  {
    year: '2024 — 2028',
    degree: 'B.Sc. Computer Science',
    school: 'Seneca Polytechnic (COMP229)',
    note: 'Specialization in Web Application Development',
  },
  {
    year: '2023 — 2024',
    degree: 'Certificate · Frontend Foundations',
    school: 'Meta (Coursera)',
    note: 'HTML · CSS · JavaScript · React essentials',
  },
  {
    year: '2022 — 2023',
    degree: 'Certificate · UX / UI Design',
    school: 'Google (Coursera)',
    note: 'Figma · user research · wireframing',
  },
  {
    year: '2020 — 2024',
    degree: 'High School Diploma',
    school: 'Local Secondary School',
    note: 'Graduated with Honours',
  },
]

function Education() {
  return (
    <section>
      <div className="eyebrow">Education &amp; Qualifications</div>
      <h1 className="page-title">Where I&apos;ve studied.</h1>
      <p className="page-sub">Every degree, every course — in one clean timeline.</p>

      <table className="neon-table">
        <thead>
          <tr>
            <th>Years</th>
            <th>Degree</th>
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
