import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, CircleHelp, Download, Plus, Save, Trash2 } from "lucide-react";
import Calendar from "./Calendar";
import MetricCard from "./MetricCard";
import { calculateCycle, formatDate, parseDateInput, toInputDate } from "../lib/cycle";
import { savePeriodToFirebase, firebaseEnabled } from "../lib/firebase";

export default function CycleModule({ state, setState }) {
  const [firstDay, setFirstDay] = useState(toInputDate(new Date()));
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [message, setMessage] = useState("");
  const [monthOffset, setMonthOffset] = useState(0);

  const cycle = useMemo(() => calculateCycle(
    parseDateInput(firstDay),
    state.settings.averageCycleLength,
    state.settings.periodLength
  ), [firstDay, state.settings]);

  const monthDate = new Date(cycle.firstDay.getFullYear(), cycle.firstDay.getMonth() + monthOffset, 1);

  function saveCycle() {
    const record = {
      id: crypto.randomUUID(),
      firstDay: toInputDate(cycle.firstDay),
      cycleLength: cycle.cycleLength,
      periodLength: cycle.periodLength,
      createdAt: new Date().toISOString()
    };
    setState((s) => ({ ...s, periods: [record, ...s.periods.filter(p => p.firstDay !== record.firstDay)] }));
    setMessage("Cycle enregistré localement.");
  }

  async function saveFirebase() {
    if (!firebaseEnabled) {
      setMessage("Firebase n'est pas configuré : le mode local reste actif.");
      return;
    }
    try {
      await savePeriodToFirebase({
        firstDay: toInputDate(cycle.firstDay),
        cycleLength: cycle.cycleLength,
        periodLength: cycle.periodLength,
        createdAt: new Date().toISOString()
      });
      setMessage("Cycle synchronisé avec Firebase.");
    } catch {
      setMessage("Impossible de synchroniser avec Firebase.");
    }
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cadence-donnees.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="module-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Module 01 · Cycle menstruel</p>
          <h1>Comprendre son cycle, mois après mois.</h1>
          <p className="hero-copy">
            Entrez le premier jour des règles. Cadence estime les prochaines étapes
            à partir de la durée moyenne du cycle configurée.
          </p>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span>01</span><span>02</span><span>03</span><span>04</span>
        </div>
      </section>

      <section className="card input-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Nouvelle estimation</p>
            <h2>Quand ont commencé les dernières règles ?</h2>
          </div>
          <CalendarDays size={22} />
        </div>

        <div className="form-row">
          <label>
            <span>Premier jour des règles</span>
            <input type="date" value={firstDay} onChange={(e) => setFirstDay(e.target.value)} />
          </label>

          <label>
            <span>Durée moyenne du cycle</span>
            <select
              value={state.settings.averageCycleLength}
              onChange={(e) => setState(s => ({
                ...s,
                settings: { ...s.settings, averageCycleLength: Number(e.target.value) }
              }))}
            >
              {[21, 24, 26, 28, 30, 32, 35, 38, 40].map(v => <option key={v} value={v}>{v} jours</option>)}
            </select>
          </label>

          <label>
            <span>Durée des règles</span>
            <select
              value={state.settings.periodLength}
              onChange={(e) => setState(s => ({
                ...s,
                settings: { ...s.settings, periodLength: Number(e.target.value) }
              }))}
            >
              {[3,4,5,6,7,8].map(v => <option key={v} value={v}>{v} jours</option>)}
            </select>
          </label>
        </div>

        <button className="text-button" onClick={() => setShowAdvanced(v => !v)}>
          <CircleHelp size={16} /> Pourquoi ces paramètres ?
        </button>
        {showAdvanced && (
          <div className="info-box">
            La durée du cycle varie d'une personne à l'autre et peut varier d'un mois à l'autre.
            L'estimation de l'ovulation utilise ici une règle simplifiée d'environ 14 jours
            avant les prochaines règles. Ce résultat ne doit pas être utilisé comme méthode
            contraceptive ou diagnostic médical.
          </div>
        )}
      </section>

      <div className="metrics-grid">
        <MetricCard icon="🩸" label="Prochaines règles" value={formatDate(cycle.nextPeriodStart)} helper={`jusqu'au ${formatDate(cycle.nextPeriodEnd)}`} />
        <MetricCard icon="◌" label="Ovulation estimée" value={formatDate(cycle.ovulation)} helper="estimation centrale" />
        <MetricCard icon="♡" label="Fenêtre fertile" value={`${formatDate(cycle.fertileStart)}`} helper={`jusqu'au ${formatDate(cycle.fertileEnd)}`} />
        <MetricCard icon="↻" label="Cycle" value={`${cycle.cycleLength} jours`} helper={`règles : ${cycle.periodLength} jours`} />
      </div>

      <Calendar cycle={cycle} monthDate={monthDate} />

      <section className="card action-card">
        <div>
          <p className="eyebrow">Actions</p>
          <h2>Conserver cette estimation</h2>
          <p>En local, vos données restent dans ce navigateur. Firebase peut être activé plus tard.</p>
        </div>
        <div className="actions">
          <button className="primary-button" onClick={saveCycle}><Save size={17} /> Enregistrer</button>
          <button className="secondary-button" onClick={saveFirebase}>☁ Firebase</button>
          <button className="secondary-button" onClick={exportData}><Download size={17} /> Exporter</button>
        </div>
        {message && <div className="toast">{message}</div>}
      </section>

      <section className="card history-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Historique</p>
            <h2>Cycles enregistrés</h2>
          </div>
          <span className="pill">{state.periods.length} enregistré(s)</span>
        </div>

        {state.periods.length === 0 ? (
          <div className="empty-state">
            <Plus size={20} />
            <span>Aucun cycle enregistré pour le moment.</span>
          </div>
        ) : (
          <div className="history-list">
            {state.periods.map((p) => {
              const c = calculateCycle(parseDateInput(p.firstDay), p.cycleLength, p.periodLength);
              return (
                <div className="history-item" key={p.id}>
                  <div className="history-date">{formatDate(c.firstDay)}</div>
                  <div><span>Ovulation estimée</span><strong>{formatDate(c.ovulation)}</strong></div>
                  <div><span>Règles suivantes</span><strong>{formatDate(c.nextPeriodStart)}</strong></div>
                  <button className="icon-button" title="Supprimer" onClick={() => setState(s => ({ ...s, periods: s.periods.filter(x => x.id !== p.id) }))}><Trash2 size={17}/></button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="month-nav">
        <button className="icon-button" onClick={() => setMonthOffset(v => v - 1)}><ChevronLeft size={18}/></button>
        <span>Navigation du calendrier</span>
        <button className="icon-button" onClick={() => setMonthOffset(v => v + 1)}><ChevronRight size={18}/></button>
      </div>
    </div>
  );
}
