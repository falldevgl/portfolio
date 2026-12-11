import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FolderKanban, Image, LayoutDashboard, LogIn, Mail, Menu, Settings, UserRound, X } from 'lucide-react'

const items = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/projects', label: 'Projets', icon: FolderKanban },
  { to: '/admin/resume', label: 'Parcours', icon: UserRound },
  { to: '/admin/media', label: 'Médiathèque', icon: Image },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/settings', label: 'Paramètres', icon: Settings },
]

export default function AdminSidebar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="admin-mobile-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Fermer la navigation' : 'Ouvrir la navigation'} aria-expanded={open}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <aside className={`admin-sidebar ${open ? 'admin-sidebar--open' : ''}`}>
        <a href="/" className="admin-brand"><span className="brand-mark">F.</span><span><b>FALL LE DESIGNER</b><small>ESPACE ADMIN</small></span></a>
        <div className="admin-profile"><span className="admin-avatar">LF</span><span><b>Lamine Fall</b><small>Administrateur</small></span><span className="admin-profile-status" /></div>
        <span className="admin-nav-label">MENU PRINCIPAL</span>
        <nav className="admin-nav">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`} onClick={() => setOpen(false)}>
              <Icon size={17} /><span>{label}</span>
              {label === 'Messages' && <i>2</i>}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <div className="admin-preview"><span className="status-dot" /><span>Mode démonstration<small>Authentification à connecter</small></span></div>
          <NavLink to="/admin/login" className="admin-logout"><LogIn size={16} /> Écran de connexion</NavLink>
        </div>
      </aside>
    </>
  )
}
