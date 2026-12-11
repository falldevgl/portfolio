import { Mail } from 'lucide-react'
import AdminPage, { AdminEmptyState } from './AdminPage.jsx'

export default function AdminMessagesPage() {
  return <AdminPage eyebrow="BOÎTE DE RÉCEPTION" title="Messages" description="Les demandes envoyées depuis le formulaire de contact." ><AdminEmptyState icon={Mail} title="Aucun message reçu" description="Les messages de vos visiteurs apparaîtront ici." /></AdminPage>
}
