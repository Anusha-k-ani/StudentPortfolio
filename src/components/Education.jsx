import { portfolioData } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="education section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Education</span>
          <h2 className="section-title">Academic Journey</h2>
        </div>

        <div className="timeline">
          {portfolioData.education.map((item, index) => (
            <article key={item.degree} className="timeline__item">
              <div className="timeline__marker">{index + 1}</div>
              <div className="timeline__content">
                <div className="timeline__header">
                  <h3>{item.degree}</h3>
                  <span className="timeline__period">{item.period}</span>
                </div>
                <p className="timeline__institution">{item.institution}</p>
                {item.location && (
                  <p className="timeline__location">{item.location}</p>
                )}
                {item.highlight && (
                  <p className="timeline__highlight">{item.highlight}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
