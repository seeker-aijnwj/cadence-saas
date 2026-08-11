// ═══════════════════════════════════════════════════════════
//  MOTEUR DE CALCUL DU CYCLE MENSTRUEL
//  Logique pure, sans dépendance UI — testable indépendamment.
// ═══════════════════════════════════════════════════════════

const addDays = (date, n) => {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}

const dureeJours = (start, end) =>
  Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1

const fmtCourt = (d) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(d)

const fmtLong = (d) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(d)

const plage = (start, end) =>
  start.toDateString() === end.toDateString()
    ? fmtCourt(start)
    : `${fmtCourt(start)} → ${fmtCourt(end)}`

const plageLongue = (start, end) =>
  start.toDateString() === end.toDateString()
    ? fmtLong(start)
    : `${fmtLong(start)} → ${fmtLong(end)}`

function buildPhase({ name, emoji, start, end, color, lightColor, description, conseil, symptomes }) {
  return {
    name, emoji, start, end, color, lightColor, description, conseil, symptomes,
    dureeJours: dureeJours(start, end),
    plage: plage(start, end),
    plageLongue: plageLongue(start, end),
  }
}

/**
 * Calcule toutes les phases d'un cycle à partir du premier jour des règles.
 * @param {Date} premierJour
 * @param {{dureeCycle?: number, dureeRegles?: number}} options
 */
export function calculerCycle(premierJour, { dureeCycle = 28, dureeRegles = 7 } = {}) {
  const j = (n) => addDays(premierJour, n)

  const reglesActuelles = buildPhase({
    name: 'Règles actuelles',
    emoji: '🩸',
    start: premierJour,
    end: j(dureeRegles - 1),
    color: '#B71C1C',
    lightColor: '#FDEDEE',
    description: "L'endomètre se desquame et est évacué. C'est le premier jour officiel du cycle.",
    conseil: '💆 Repos, chaleur sur l\u2019abdomen, hydratation et alimentation riche en fer.',
    symptomes: ['Crampes abdominales', 'Fatigue', 'Maux de dos', 'Maux de tête', 'Irritabilité'],
  })

  const phaseFolliculaire = buildPhase({
    name: 'Phase folliculaire',
    emoji: '🌱',
    start: j(dureeRegles),
    end: j(11),
    color: '#2E7D32',
    lightColor: '#EAF5EA',
    description: "Les follicules ovariens mûrissent sous l'effet de la FSH. L'endomètre se reconstruit.",
    conseil: '🏃 Profitez de l\u2019énergie retrouvée : sport, créativité, nouveaux projets.',
    symptomes: ['Énergie accrue', 'Humeur positive', 'Peau lumineuse', 'Libido croissante'],
  })

  const fenetreFertile = buildPhase({
    name: 'Fenêtre fertile',
    emoji: '💚',
    start: j(9),
    end: j(13),
    color: '#388E3C',
    lightColor: '#F2F8F0',
    description: 'Les spermatozoïdes peuvent survivre jusqu\u2019à 5 jours. Fertilité maximale sur cette période.',
    conseil: '👶 Période idéale pour concevoir, ou à surveiller si vous souhaitez éviter une grossesse.',
    symptomes: ['Glaire cervicale abondante et transparente', 'Libido élevée', 'Légère douleur pelvienne'],
  })

  const ovulation = buildPhase({
    name: 'Ovulation',
    emoji: '⭐',
    start: j(12),
    end: j(13),
    color: '#B8860B',
    lightColor: '#FDF6E3',
    description: "L'ovule est libéré par l'ovaire. Il reste viable 12 à 24 heures — pic de fertilité.",
    conseil: '🌡️ Vous pouvez noter une légère hausse de température basale et une glaire filante.',
    symptomes: ['Douleur pelvienne (Mittelschmerz)', 'Glaire filante transparente', 'Sensibilité des seins', 'Libido au maximum'],
  })

  const phaseLuteale = buildPhase({
    name: 'Phase lutéale',
    emoji: '🌙',
    start: j(14),
    end: j(dureeCycle - 2),
    color: '#6A1B9A',
    lightColor: '#F5EEF8',
    description: 'Le corps jaune sécrète de la progestérone pour préparer l\u2019endomètre à une éventuelle grossesse.',
    conseil: '🧘 Favorisez la détente, le magnésium, et réduisez le sucre pour atténuer le SPM.',
    symptomes: ['Syndrome prémenstruel (SPM)', 'Sensibilité des seins', 'Ballonnements', 'Changements d\u2019humeur', 'Fringales'],
  })

  const prochainesRegles = buildPhase({
    name: 'Prochaines règles',
    emoji: '🩸',
    start: j(dureeCycle),
    end: j(dureeCycle + dureeRegles - 1),
    color: '#C62828',
    lightColor: '#FDEDEE',
    description: 'Début estimé du prochain cycle, si la fécondation n\u2019a pas eu lieu.',
    conseil: '📅 Marquez cette date dans votre agenda et préparez vos protections à l\u2019avance.',
    symptomes: ['Crampes abdominales', 'Fatigue', 'Maux de tête', 'Irritabilité'],
  })

  return {
    reglesActuelles,
    phaseFolliculaire,
    fenetreFertile,
    ovulation,
    phaseLuteale,
    prochainesRegles,
    toutes: [reglesActuelles, phaseFolliculaire, fenetreFertile, ovulation, phaseLuteale, prochainesRegles],
  }
}

/**
 * À partir d'un historique d'entrées {startDate}, calcule la durée
 * moyenne du cycle observée (affine les prédictions au fil du temps).
 */
export function dureeCycleMoyenne(historique) {
  if (!historique || historique.length < 2) return null
  const dates = [...historique]
    .map((h) => new Date(h.startDate))
    .sort((a, b) => a - b)
  const ecarts = []
  for (let i = 1; i < dates.length; i++) {
    ecarts.push(dureeJours(dates[i - 1], addDays(dates[i], -1)))
  }
  const moyenne = ecarts.reduce((a, b) => a + b, 0) / ecarts.length
  return Math.round(moyenne)
}

export { addDays, fmtLong, fmtCourt }
