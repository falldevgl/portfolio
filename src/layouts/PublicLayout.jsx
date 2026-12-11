import { Outlet } from 'react-router-dom'
import PublicFooter from '../components/public/PublicFooter.jsx'
import PublicNavbar from '../components/public/PublicNavbar.jsx'

export default function PublicLayout() {
  return (
    <div className="public-shell">
      <PublicNavbar />
      <main>
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  )
}
