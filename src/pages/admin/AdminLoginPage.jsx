import { ArrowLeft, ArrowRight, LockKeyhole } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AdminLoginPage() {
  return (
    <main className="login-page">
      <Link to="/" className="login-back"><ArrowLeft size={16} /> Retour au site</Link>
      <section className="login-card">
        <a href="/" className="admin-brand login-brand"><span className="brand-mark">F.</span><span><b>FALL LE DESIGNER</b><small>ESPACE ADMIN</small></span></a>
        <span className="login-icon"><LockKeyhole size={21} /></span>
        <span className="admin-eyebrow">BIENVENUE</span>
        <h1>Connexion</h1>
        <p>Connectez-vous pour accéder à votre espace de gestion.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label>Adresse e-mail<input type="email" placeholder="vous@exemple.com" autoComplete="email" /></label>
          <label>Mot de passe<input type="password" placeholder="••••••••••" autoComplete="current-password" /></label>
          <button type="submit">Se connecter <ArrowRight size={16} /></button>
        </form>
        <div className="login-notice">La connexion Supabase sera activée lors de l’implémentation de l’authentification.</div>
      </section>
      <span className="login-footer">FALL LE DESIGNER <i /> ZIGUINCHOR, SÉNÉGAL</span>
    </main>
  )
}
