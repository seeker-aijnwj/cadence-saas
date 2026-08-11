import { useMemo, useState } from 'react'
import { calculerCycle, dureeCycleMoyenne, fmtLong } from './cycleEngine.js'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import './CyclePage.css'

const AUJOURD_HUI = new Date().toISOString().slice(0, 10)

export default function CyclePage() {
  const [historique, setHistorique] = useLocalStorage('cycle:historique', [])
  const [dateSaisie, setDateSaisie] = useState(AUJOURD_HUI)
  const [dureeCycle, setDureeCycle] = useState(28)
  const [dureeRegles, setDureeRegles] = useState(7)
  const [ongletActif, setOngletActif] = useState('calcul') // 'calcul' | 'historique'

  const moyenneObservee = useMemo(() => dureeCycleMoyenne(historique), [historique])

  const cycle = useMemo(() => {
    if (!dateSaisie) return null
    const [y, m, d] = dateSaisie.split('-').map(Number)
    return calculerCycle(new Date(y, m - 1, d), { dureeCycle, dureeRegles })
  }, [dateSaisie, dureeCycle, dureeRegles])

  function enregistrerDansHistorique() {
    if (!dateSaisie) return
    const entree = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      startDate: dateSaisie,
      dureeCycle,
      dureeRegles,
      creeLe: new Date().toISOString(),
    }
    setHistorique((prev) =>
      [...prev, entree].sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
    )
    setOngletActif('historique')
  }

  function supprimerEntree(id) {
    setHistorique((prev) => prev.filter((e) => e.id !== id))
  }

  return (
    <div className="fade-in">
      <p className="eyebrow">Module · Cycle menstruel</p>
      <h1 className="cycle-title">🌙 Suivi de votre cycle</h1>
      <p className="cycle-lead">
        Indiquez le premier jour de vos dernières règles pour obtenir toutes les
        prévisions, ou consultez votre historique enregistré.
      </p>

      <div className="tabs">
        <button
          className={'tab' + (ongletActif === 'calcul' ? ' is-active' : '')}
          onClick={() => setOngletActif('calcul')}
        >
          Calculer
        </button>
        <button
          className={'tab' + (ongletActif === 'historique' ? ' is-active' : '')}
          onClick={() => setOngletActif('historique')}
        >
          Historique {historique.length > 0 && `(${historique.length})`}
        </button>
      </div>

      {ongletActif === 'calcul' && (
        <>
          <div className="card cycle-form">
            <div className="cycle-form-row">
              <label>
                <span className="cycle-form-label">Premier jour des règles</span>
                <input
                  type="date"
                  value={dateSaisie}
                  max={AUJOURD_HUI}
                  onChange={(e) => setDateSaisie(e.target.value)}
                  className="cycle-input"
                />
              </label>
            </div>

            <div className="cycle-form-row cycle-form-row-double">
              <label>
                <span className="cycle-form-label">
                  Durée du cycle (jours)
                  {moyenneObservee && (
                    <span className="cycle-suggestion"> · moyenne observée : {moyenneObservee}j</span>
                  )}
                </span>
                <input
                  type="number"
                  min={21}
                  max={40}
                  value={dureeCycle}
                  onChange={(e) => setDureeCycle(Number(e.target.value) || 28)}
                  className="cycle-input"
                />
              </label>
              <label>
                <span className="cycle-form-label">Durée des règles (jours)</span>
                <input
                  type="number"
                  min={2}
                  max={10}
                  value={dureeRegles}
                  onChange={(e) => setDureeRegles(Number(e.target.value) || 7)}
                  className="cycle-input"
                />
              </label>
            </div>

            <button className="btn-primary" onClick={enregistrerDansHistorique}>
              Enregistrer dans mon historique
            </button>
          </div>

          {cycle && <ResumeCycle cycle={cycle} />}
          {cycle && <PhasesDetail phases={cycle.toutes} />}

          <div className="cycle-disclaimer">
            ⚠️ Ces calculs sont basés sur un cycle moyen et fournissent des estimations.
            Chaque personne est unique — pour un suivi médical précis, consultez un(e)
            professionnel(le) de santé.
          </div>
        </>
      )}

      {ongletActif === 'historique' && (
        <Historique
          historique={historique}
          onSupprimer={supprimerEntree}
          moyenneObservee={moyenneObservee}
        />
      )}
    </div>
  )
}

// ── Résumé (encart mis en avant) ────────────────────────
function ResumeCycle({ cycle }) {
  const { ovulation, fenetreFertile, prochainesRegles } = cycle
  return (
    <div className="cycle-summary">
      <h3 className="cycle-summary-title">✨ Résumé de votre cycle</h3>
      <div className="cycle-summary-grid">
        <SummaryItem emoji="⭐" label="Ovulation prévue" valeur={ovulation.plageLongue} duree={ovulation.dureeJours} />
        <SummaryItem emoji="💚" label="Fenêtre fertile" valeur={fenetreFertile.plageLongue} duree={fenetreFertile.dureeJours} />
        <SummaryItem emoji="🩸" label="Prochaines règles" valeur={prochainesRegles.plageLongue} duree={prochainesRegles.dureeJours} />
      </div>
    </div>
  )
}

function SummaryItem({ emoji, label, valeur, duree }) {
  return (
    <div className="summary-item">
      <span className="summary-item-emoji">{emoji}</span>
      <div className="summary-item-texte">
        <div className="summary-item-label">{label}</div>
        <div className="summary-item-valeur">{valeur}</div>
      </div>
      <span className="summary-item-duree">{duree} j</span>
    </div>
  )
}

// ── Détail des phases ────────────────────────────────────
function PhasesDetail({ phases }) {
  return (
    <div className="phases-list">
      {phases.map((phase) => (
        <div key={phase.name} className="phase-card" style={{ '--phase-color': phase.color, '--phase-light': phase.lightColor }}>
          <div className="phase-header">
            <span className="phase-emoji">{phase.emoji}</span>
            <div className="phase-header-texte">
              <div className="phase-nom">{phase.name}</div>
              <div className="phase-dates">{phase.plageLongue}</div>
            </div>
            <span className="phase-duree-pill">{phase.dureeJours} j</span>
          </div>
          <p className="phase-description">{phase.description}</p>
          <div className="phase-conseil">{phase.conseil}</div>
          <div className="phase-symptomes">
            {phase.symptomes.map((s) => (
              <span key={s} className="phase-symptome-pill">{s}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Historique ────────────────────────────────────────────
function Historique({ historique, onSupprimer, moyenneObservee }) {
  if (historique.length === 0) {
    return (
      <div className="card historique-vide">
        <span style={{ fontSize: 32 }}>📖</span>
        <p>Aucune entrée pour l'instant. Enregistrez un calcul depuis l'onglet « Calculer » pour commencer votre historique.</p>
      </div>
    )
  }

  return (
    <div className="fade-in">
      {moyenneObservee && (
        <div className="historique-stat">
          📊 D'après vos {historique.length} entrées, votre durée de cycle moyenne
          observée est de <strong>{moyenneObservee} jours</strong>.
        </div>
      )}
      <div className="card historique-table-wrap">
        <table className="historique-table">
          <thead>
            <tr>
              <th>Premier jour</th>
              <th>Cycle</th>
              <th>Règles</th>
              <th>Enregistré le</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {historique.map((e) => (
              <tr key={e.id}>
                <td className="historique-date-cell">{fmtLong(new Date(e.startDate))}</td>
                <td>{e.dureeCycle} j</td>
                <td>{e.dureeRegles} j</td>
                <td className="historique-meta">{new Date(e.creeLe).toLocaleDateString('fr-FR')}</td>
                <td>
                  <button className="historique-supprimer" onClick={() => onSupprimer(e.id)} title="Supprimer">
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
