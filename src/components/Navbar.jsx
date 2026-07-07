import { useEffect, useState } from 'react'
import { portfolioData } from '../data/portfolioData'

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = portfolioData.navLinks.map((link) => link.id)
      const scrollPosition = window.scrollY + 120

      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(sections[i])
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <button
          type="button"
          className="navbar__brand"
          onClick={() => scrollTo('home')}
        >
          <span className="navbar__brand-mark">AK</span>
          <span className="navbar__brand-text">{portfolioData.name}</span>
        </button>

        <button
          type="button"
          className={`navbar__toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__nav ${menuOpen ? 'is-open' : ''}`}>
          {portfolioData.navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`navbar__link ${
                activeSection === link.id ? 'is-active' : ''
              }`}
              onClick={() => scrollTo(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
