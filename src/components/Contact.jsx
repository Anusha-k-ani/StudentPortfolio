import { portfolioData } from '../data/portfolioData'

const socialLinks = [
  {
    name: 'LinkedIn',
    url: portfolioData.social.linkedin,
    icon: 'in',
  },
  {
    name: 'GitHub',
    url: portfolioData.social.github,
    icon: 'GH',
  },
  {
    name: 'LeetCode',
    url: portfolioData.social.leetcode,
    icon: 'LC',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <p>
              I&apos;m open to internships, collaborations, and learning
              opportunities. Feel free to reach out!
            </p>

            <div className="contact__items">
              <a
                href={`mailto:${portfolioData.email}`}
                className="contact__item"
              >
                <span className="contact__icon">@</span>
                <div>
                  <strong>Email</strong>
                  <p>{portfolioData.email}</p>
                </div>
              </a>
              <a href={`tel:${portfolioData.phone}`} className="contact__item">
                <span className="contact__icon">#</span>
                <div>
                  <strong>Phone</strong>
                  <p>{portfolioData.phone}</p>
                </div>
              </a>
              <div className="contact__item">
                <span className="contact__icon">*</span>
                <div>
                  <strong>Location</strong>
                  <p>{portfolioData.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact__social">
            <h3>Find me online</h3>
            <div className="social-links">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <span className="social-link__icon">{link.icon}</span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
