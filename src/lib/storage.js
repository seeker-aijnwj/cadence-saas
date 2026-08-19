const KEY = "cadence-mvp-state-v1";

const initialState = {
  settings: {
    averageCycleLength: 28,
    periodLength: 5
  },
  periods: [],
  theme: "light"
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initialState;
    return { ...initialState, ...JSON.parse(raw) };
  } catch {
    return initialState;
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function clearState() {
  localStorage.removeItem(KEY);
}
