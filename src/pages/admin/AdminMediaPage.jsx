import { Image } from 'lucide-react'
import AdminPage, { AdminEmptyState } from './AdminPage.jsx'

export default function AdminMediaPage() {
  return <AdminPage eyebrow="FICHIERS" title="Médiathèque" description="Retrouvez les images et fichiers associés à votre portfolio." action="Importer un fichier"><AdminEmptyState icon={Image} title="Votre médiathèque est vide" description="Vos fichiers apparaîtront ici lorsque le stockage sera configuré." /></AdminPage>
}
