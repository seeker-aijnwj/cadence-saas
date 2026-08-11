import { useNavigate } from 'react-router-dom'
import { modules } from '../modules/registry.js'
import './Dashboard.css'

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="fade-in">
      <p className="eyebrow">Bienvenue sur Cadence</p>
      <h1 className="dashboard-title">Pilotez les cycles de votre vie.</h1>
      <p className="dashboard-lead">
        Cadence rassemble, au même endroit, tout ce qui revient par cycles dans votre
        quotidien : votre cycle menstruel aujourd'hui, votre budget mensuel et bien
        d'autres rythmes de vie demain.
      </p>

      <div className="dashboard-grid">
        {modules.map((m) => (
          <button
            key={m.id}
            className={'module-card' + (!m.disponible ? ' module-card-disabled' : '')}
            style={{ '--module-color': m.couleur }}
            onClick={() => m.disponible && navigate(m.path)}
            disabled={!m.disponible}
          >
            <span className="module-card-icon">{m.icone}</span>
            <div className="module-card-nom">{m.nom}</div>
            <p className="module-card-desc">{m.description}</p>
            <span className="module-card-cta">
              {m.disponible ? 'Ouvrir le module →' : 'Bientôt disponible'}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
