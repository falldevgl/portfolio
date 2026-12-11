import { ArrowUpRight, Eye, FolderKanban, Mail, Plus, TrendingUp } from 'lucide-react'
import AdminPage from './AdminPage.jsx'

const stats = [
  { label: 'Projets publiés', value: '00', change: 'Votre portfolio démarre ici', icon: FolderKanban },
  { label: 'Visites du portfolio', value: '—', change: 'Statistiques à connecter', icon: Eye },
  { label: 'Messages reçus', value: '00', change: 'Aucun nouveau message', icon: Mail },
]

export default function AdminDashboardPage() {
  return (
    <AdminPage eyebrow="VOTRE ESPACE" title="Bonjour, Lamine" description="Voici un aperçu de votre espace de travail.">
      <div className="admin-stats-grid">
        {stats.map(({ label, value, change, icon: Icon }) => <article className="admin-stat-card" key={label}><span className="admin-stat-icon"><Icon size={18} /></span><span>{label}</span><strong>{value}</strong><small>{change}</small></article>)}
      </div>
      <div className="admin-dashboard-grid">
        <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">ACTIVITÉ</span><h2>Vue d’ensemble</h2></div><span className="admin-period">Cette semaine <TrendingUp size={14} /></span></div><div className="admin-chart-placeholder"><div className="chart-grid">{[1, 2, 3, 4].map((item) => <i key={item} />)}</div><div className="chart-empty"><span>—</span><p>Les données apparaîtront lorsque vos outils seront connectés.</p></div><div className="chart-days"><span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span></div></div></section>
        <section className="admin-panel quick-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">ACCÈS RAPIDE</span><h2>Continuer le travail</h2></div></div><a href="/admin/projects"><span className="quick-icon"><Plus size={17} /></span><span><b>Ajouter un projet</b><small>Présentez une réalisation</small></span><ArrowUpRight size={16} /></a><a href="/admin/resume"><span className="quick-icon"><Plus size={17} /></span><span><b>Compléter le parcours</b><small>Ajoutez vos expériences</small></span><ArrowUpRight size={16} /></a></section>
      </div>
      <div className="admin-demo-notice"><span>i</span><p><b>Socle de démonstration</b> — Les contenus sont statiques pour le moment. La connexion à Supabase et la protection des routes seront ajoutées dans une prochaine étape.</p></div>
    </AdminPage>
  )
}
