import { ArrowUpRight, MoveUp } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage.js'

export default function PublicFooter() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <a className="brand" href="#home">
        <span className="brand-mark">F.</span>
        <span className="brand-name">FALL LE DESIGNER</span>
      </a>
      <span>{t.contact.footer}</span>
      <div className="footer-links">
        <a href="mailto:contact@fallledesigner.com" aria-label={t.contact.email}><ArrowUpRight size={17} /></a>
        <a href="#home" aria-label="Retour en haut"><MoveUp size={17} /></a>
      </div>
    </footer>
  )
}
