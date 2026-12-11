import { UserRound } from 'lucide-react'
import AdminPage, { AdminEmptyState } from './AdminPage.jsx'

export default function AdminResumePage() {
  return <AdminPage eyebrow="PROFIL" title="Parcours" description="Préparez vos expériences, formations et compétences." action="Ajouter une entrée"><AdminEmptyState icon={UserRound} title="Votre parcours se construit ici" description="Ajoutez des éléments pour enrichir votre présentation." /></AdminPage>
}
