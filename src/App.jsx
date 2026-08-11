import { HashRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { modules } from './modules/registry.js'

export default function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <Sidebar />
        <main className="app-main">
          <div className="app-main-inner">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              {modules
                .filter((m) => m.disponible)
                .map((m) => (
                  <Route key={m.id} path={m.path} element={<m.composant />} />
                ))}
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  )
}
