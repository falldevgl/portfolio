import { Settings } from 'lucide-react'
import AdminPage, { AdminEmptyState } from './AdminPage.jsx'

export default function AdminSettingsPage() {
  return <AdminPage eyebrow="PRÉFÉRENCES" title="Paramètres" description="Les réglages généraux de votre portfolio."><AdminEmptyState icon={Settings} title="Paramètres à configurer" description="Les préférences du site seront disponibles dans une prochaine étape." /></AdminPage>
}
