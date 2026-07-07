import { portfolioData } from '../data/portfolioData'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero section">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">Welcome to my portfolio</p>
          <h1 className="hero__title">
            Hi, I&apos;m <span>{portfolioData.name}</span>
          </h1>
          <p className="hero__subtitle">{portfolioData.title}</p>
          <p className="hero__tagline">{portfolioData.tagline}</p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollTo('projects')}
            >
              View Projects
            </button>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => scrollTo('contact')}
            >
              Contact Me
            </button>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <strong>{portfolioData.cgpa}</strong>
              <span>CGPA</span>
            </div>
            <div className="hero__stat">
              <strong>4+</strong>
              <span>Projects</span>
            </div>
            <div className="hero__stat">
              <strong>12+</strong>
              <span>Skills</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-ring">
            <img
              src={portfolioData.profileImage}
              alt={`${portfolioData.name} profile`}
              className="hero__image"
            />
          </div>
          <div className="hero__badge hero__badge--top">MCA @ BMSIT</div>
          <div className="hero__badge hero__badge--bottom">Data Science</div>
        </div>
      </div>
    </section>
  )
}
