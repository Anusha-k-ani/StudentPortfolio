import { portfolioData } from '../data/portfolioData'

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Projects</span>
          <h2 className="section-title">Work I&apos;ve Done</h2>
        </div>

        <div className="projects__grid">
          {portfolioData.projects.map((project) => (
            <article key={project.title} className="project-card">
              <span className="project-card__type">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="chip-group">
                {project.technologies.map((tech) => (
                  <span key={tech} className="chip chip--tech">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
