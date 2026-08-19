function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function parseDateInput(value) {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function toInputDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return startOfDay(result);
}

export function diffDays(a, b) {
  const ms = startOfDay(a).getTime() - startOfDay(b).getTime();
  return Math.round(ms / 86400000);
}

export function formatDate(date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

export function formatShortDate(date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
}

export function calculateCycle(firstDay, cycleLength = 28, periodLength = 5) {
  const start = startOfDay(firstDay);
  const nextPeriodStart = addDays(start, cycleLength);

  // Estimation simple : ovulation ~14 jours avant le prochain début de règles.
  const ovulation = addDays(nextPeriodStart, -14);
  const fertileStart = addDays(ovulation, -5);
  const fertileEnd = addDays(ovulation, 1);
  const nextPeriodEnd = addDays(nextPeriodStart, Math.max(0, periodLength - 1));

  return {
    firstDay: start,
    cycleLength,
    periodLength,
    nextPeriodStart,
    nextPeriodEnd,
    ovulation,
    fertileStart,
    fertileEnd,
    lutealStart: addDays(ovulation, 1)
  };
}

export function cyclePhase(date, cycle) {
  const day = diffDays(date, cycle.firstDay) + 1;
  if (day < 1 || day > cycle.cycleLength) return "Hors cycle";
  if (day <= cycle.periodLength) return "Règles";
  if (date >= cycle.fertileStart && date <= cycle.fertileEnd) return "Fenêtre fertile";
  if (date < cycle.ovulation) return "Phase folliculaire";
  return "Phase lutéale";
}

export function buildMonthCalendar(year, monthIndex, cycle) {
  const first = new Date(year, monthIndex, 1);
  const last = new Date(year, monthIndex + 1, 0);
  const mondayOffset = (first.getDay() + 6) % 7;
  const cells = [];

  for (let i = 0; i < mondayOffset; i++) cells.push(null);

  for (let d = 1; d <= last.getDate(); d++) {
    const date = new Date(year, monthIndex, d);
    cells.push({
      date,
      phase: cyclePhase(date, cycle),
      isPeriod: date >= cycle.firstDay && date <= cycle.nextPeriodEnd && (
        date <= addDays(cycle.firstDay, cycle.periodLength - 1) ||
        date >= cycle.nextPeriodStart
      ),
      isOvulation: toInputDate(date) === toInputDate(cycle.ovulation),
      isFertile: date >= cycle.fertileStart && date <= cycle.fertileEnd
    });
  }

  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
