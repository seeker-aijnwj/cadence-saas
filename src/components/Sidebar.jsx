import { NavLink } from 'react-router-dom'
import { modules } from '../modules/registry.js'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark">◐</span>
        <div>
          <div className="sidebar-brand-name">Cadence</div>
          <div className="sidebar-brand-tagline">les cycles de votre vie</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) => 'sidebar-link' + (isActive ? ' is-active' : '')}
        >
          <span className="sidebar-link-icon">🏠</span>
          Tableau de bord
        </NavLink>

        {modules.map((m) => (
          <NavLink
            key={m.id}
            to={m.disponible ? m.path : '#'}
            className={({ isActive }) =>
              'sidebar-link' +
              (isActive && m.disponible ? ' is-active' : '') +
              (!m.disponible ? ' is-disabled' : '')
            }
            onClick={(e) => { if (!m.disponible) e.preventDefault() }}
          >
            <span className="sidebar-link-icon">{m.icone}</span>
            {m.nom}
            {!m.disponible && <span className="sidebar-soon">bientôt</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span>🔒 Vos données restent sur cet appareil</span>
      </div>
    </aside>
  )
}
