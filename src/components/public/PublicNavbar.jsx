import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage.js'

const links = [
  ['about', '#about'],
  ['services', '#services'],
  ['work', '#work'],
  ['skills', '#skills'],
  ['journey', '#journey'],
]

export default function PublicNavbar() {
  const { language, setLanguage, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Navigation principale">
        <a href="#home" className="brand" aria-label="FALL LE DESIGNER, accueil">
          <span className="brand-mark">F.</span>
          <span className="brand-name">FALL LE DESIGNER</span>
        </a>
        <div className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
          {links.map(([key, href]) => (
            <a key={key} href={href} onClick={() => setMenuOpen(false)}>
              {t.nav[key]}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            {t.nav.contact} <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="nav-actions">
          <span className="availability"><i /> {t.nav.availability}</span>
          <label className="language-select">
            <span className="sr-only">Language</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label="Choisir la langue"
            >
              <option value="fr">FR</option>
              <option value="en">EN</option>
            </select>
          </label>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
