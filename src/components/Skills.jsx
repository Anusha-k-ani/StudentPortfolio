import { portfolioData } from '../data/portfolioData'

export default function Skills() {
  const categories = [
    ...new Set(portfolioData.skills.technical.map((skill) => skill.category)),
  ]

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Skills</span>
          <h2 className="section-title">What I Know</h2>
        </div>

        <div className="skills__grid">
          {categories.map((category) => (
            <div key={category} className="skills__group">
              <h3>{category}</h3>
              <div className="chip-group">
                {portfolioData.skills.technical
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <span key={skill.name} className="chip chip--skill">
                      {skill.name}
                    </span>
                  ))}
              </div>
            </div>
          ))}

          <div className="skills__group">
            <h3>Languages</h3>
            <div className="chip-group">
              {portfolioData.skills.languages.map((language) => (
                <span key={language} className="chip chip--skill">
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
