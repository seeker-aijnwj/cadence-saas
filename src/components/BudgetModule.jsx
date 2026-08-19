import { useMemo, useState } from "react";
import { Plus, Wallet, Trash2 } from "lucide-react";

const initial = [
  { id: 1, label: "Logement", amount: 250000, type: "Dépense" },
  { id: 2, label: "Alimentation", amount: 120000, type: "Dépense" },
  { id: 3, label: "Salaire", amount: 650000, type: "Revenu" }
];

export default function BudgetModule() {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cadence-budget-v1")) || initial; } catch { return initial; }
  });
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Dépense");

  const total = useMemo(() => items.reduce((sum, x) => sum + (x.type === "Revenu" ? x.amount : -x.amount), 0), [items]);

  function add() {
    if (!label || !amount) return;
    const next = [...items, { id: crypto.randomUUID(), label, amount: Number(amount), type }];
    setItems(next);
    localStorage.setItem("cadence-budget-v1", JSON.stringify(next));
    setLabel(""); setAmount("");
  }

  function remove(id) {
    const next = items.filter(x => x.id !== id);
    setItems(next);
    localStorage.setItem("cadence-budget-v1", JSON.stringify(next));
  }

  return (
    <div className="module-stack">
      <section className="hero-card budget-hero">
        <div>
          <p className="eyebrow">Module 02 · Budget</p>
          <h1>Donner un rythme à son argent.</h1>
          <p className="hero-copy">Un premier aperçu du module budget familial et mensuel. Les données sont locales dans ce MVP.</p>
        </div>
        <Wallet size={90} strokeWidth={1.1} />
      </section>

      <div className="metrics-grid">
        <div className="metric-card"><div className="metric-icon">💰</div><div><span>Solde prévisionnel</span><strong>{total.toLocaleString("fr-FR")} FCFA</strong></div></div>
        <div className="metric-card"><div className="metric-icon">↗</div><div><span>Revenus</span><strong>{items.filter(x=>x.type==="Revenu").reduce((s,x)=>s+x.amount,0).toLocaleString("fr-FR")} FCFA</strong></div></div>
        <div className="metric-card"><div className="metric-icon">↘</div><div><span>Dépenses</span><strong>{items.filter(x=>x.type==="Dépense").reduce((s,x)=>s+x.amount,0).toLocaleString("fr-FR")} FCFA</strong></div></div>
      </div>

      <section className="card">
        <div className="section-heading"><div><p className="eyebrow">Transaction</p><h2>Ajouter une ligne</h2></div></div>
        <div className="form-row">
          <label><span>Libellé</span><input value={label} onChange={e=>setLabel(e.target.value)} placeholder="Ex. Électricité" /></label>
          <label><span>Montant</span><input type="number" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="50000" /></label>
          <label><span>Type</span><select value={type} onChange={e=>setType(e.target.value)}><option>Revenu</option><option>Dépense</option></select></label>
          <button className="primary-button align-end" onClick={add}><Plus size={17}/> Ajouter</button>
        </div>
      </section>

      <section className="card">
        <div className="section-heading"><div><p className="eyebrow">Mois en cours</p><h2>Budget</h2></div></div>
        <div className="history-list">
          {items.map(x => (
            <div className="history-item" key={x.id}>
              <div className="history-date">{x.label}</div>
              <div><span>Type</span><strong>{x.type}</strong></div>
              <div><span>Montant</span><strong>{x.amount.toLocaleString("fr-FR")} FCFA</strong></div>
              <button className="icon-button" onClick={()=>remove(x.id)}><Trash2 size={17}/></button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
