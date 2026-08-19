import { useEffect, useState } from "react";
import { Activity, BarChart3, Moon, Sun, Settings, HeartPulse, WalletCards, ShieldCheck, Trash2 } from "lucide-react";
import Logo from "./components/Logo";
import CycleModule from "./components/CycleModule";
import BudgetModule from "./components/BudgetModule";
import { clearState, loadState, saveState } from "./lib/storage";
import "./styles.css";

export default function App() {
  const [state, setState] = useState(loadState);
  const [active, setActive] = useState("cycle");
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    saveState(state);
    document.documentElement.dataset.theme = state.theme;
  }, [state]);

  function toggleTheme() {
    setState(s => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }));
  }

  function reset() {
    if (!confirm("Supprimer toutes les données locales de Cadence ?")) return;
    clearState();
    location.reload();
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo />
        <div className="sidebar-caption">CYCLES DE LA VIE</div>

        <nav>
          <button className={active === "cycle" ? "nav-item active" : "nav-item"} onClick={() => setActive("cycle")}>
            <HeartPulse size={18}/><span>Cycle menstruel</span><em>MVP</em>
          </button>
          <button className={active === "budget" ? "nav-item active" : "nav-item"} onClick={() => setActive("budget")}>
            <WalletCards size={18}/><span>Budget</span><em>Beta</em>
          </button>
          <button className="nav-item disabled" disabled><BarChart3 size={18}/><span>Rapports</span><em>Bientôt</em></button>
        </nav>

        <div className="sidebar-bottom">
          <div className="privacy-card">
            <ShieldCheck size={18}/>
            <div><strong>Mode local</strong><span>Vos données restent dans ce navigateur.</span></div>
          </div>
          <button className="nav-item" onClick={() => setSettingsOpen(v => !v)}><Settings size={18}/><span>Paramètres</span></button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-brand"><Logo compact /></div>
          <div className="breadcrumb"><Activity size={17}/><span>Cadence / {active === "cycle" ? "Cycle menstruel" : "Budget"}</span></div>
          <div className="top-actions">
            <span className="local-badge">● Local</span>
            <button className="icon-button" title="Changer le thème" onClick={toggleTheme}>
              {state.theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}
            </button>
          </div>
        </header>

        {active === "cycle" ? <CycleModule state={state} setState={setState}/> : <BudgetModule/>}

        {settingsOpen && (
          <section className="settings-panel card">
            <div className="section-heading"><div><p className="eyebrow">Paramètres</p><h2>Cadence</h2></div></div>
            <div className="settings-grid">
              <label><span>Durée moyenne du cycle</span><input type="number" min="15" max="60" value={state.settings.averageCycleLength} onChange={e=>setState(s=>({...s, settings:{...s.settings, averageCycleLength:Number(e.target.value)}}))}/></label>
              <label><span>Durée des règles</span><input type="number" min="1" max="15" value={state.settings.periodLength} onChange={e=>setState(s=>({...s, settings:{...s.settings, periodLength:Number(e.target.value)}}))}/></label>
            </div>
            <button className="danger-button" onClick={reset}><Trash2 size={17}/> Effacer les données locales</button>
          </section>
        )}

        <footer className="footer">
          <span>Cadence SaaS · MVP v0.1.0</span>
          <span>Estimation informative · Pas un dispositif médical</span>
        </footer>
      </main>
    </div>
  );
}
