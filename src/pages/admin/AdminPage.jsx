import { ArrowUpRight, Plus } from 'lucide-react'

export default function AdminPage({ eyebrow, title, description, action, children }) {
  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div><span className="admin-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>
        {action && <button className="admin-action-button" type="button"><Plus size={16} />{action}</button>}
      </header>
      {children}
    </div>
  )
}

export function AdminEmptyState({ icon: Icon, title, description }) {
  return <div className="admin-empty"><span><Icon size={22} /></span><h2>{title}</h2><p>{description}</p><a href="/">{'Voir le site public'} <ArrowUpRight size={15} /></a></div>
}
