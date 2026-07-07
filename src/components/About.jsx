import { portfolioData } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Who I Am</h2>
        </div>

        <div className="about__grid">
          <div className="about__card">
            <p className="about__text">{portfolioData.about}</p>
            <div className="about__details">
              <div>
                <span className="about__label">Location</span>
                <p>{portfolioData.location}</p>
              </div>
              <div>
                <span className="about__label">Email</span>
                <p>
                  <a href={`mailto:${portfolioData.email}`}>
                    {portfolioData.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="about__interests">
            <h3>Interests</h3>
            <div className="chip-group">
              {portfolioData.interests.map((interest) => (
                <span key={interest} className="chip">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
