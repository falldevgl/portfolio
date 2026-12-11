import { FolderKanban } from 'lucide-react'
import AdminPage, { AdminEmptyState } from './AdminPage.jsx'

export default function AdminProjectsPage() {
  return <AdminPage eyebrow="PORTFOLIO" title="Projets" description="Gérez les réalisations présentées sur votre site." action="Nouveau projet"><AdminEmptyState icon={FolderKanban} title="Aucun projet pour le moment" description="Les projets que vous ajouterez apparaîtront ici." /></AdminPage>
}
