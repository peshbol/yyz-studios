// Saves the user's own data in the browser (localStorage), so changes
// carry from page to page: added events, class sign-ups, tickets,
// chosen crew, settings and name. If storage is blocked, the app still
// works for the current page.

const KEY = "yyz-studios-v1";

const DEFAULTS = {
  user: { name: "Kat", email: "", signedIn: false },
  crewId: "yyz",
  userEvents: [],   // events added with "Add Event"
  signups: [],      // ids of Discover classes the user signed up for
  tickets: {},      // listing id → number of tickets
  settings: {
    reminders: true,
    crewUpdates: true,
    overlapAlerts: true,
    defaultView: "week",
  },
};

let memory = null;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getState() {
  if (memory) return memory;
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(KEY));
  } catch (error) {
    saved = null;
  }
  const base = clone(DEFAULTS);
  memory = saved
    ? {
        ...base,
        ...saved,
        user: { ...base.user, ...saved.user },
        settings: { ...base.settings, ...saved.settings },
      }
    : base;
  return memory;
}

export function updateState(change) {
  const state = getState();
  change(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (error) {
    // Storage is not available (for example, private browsing). Keep the change in memory.
  }
  return state;
}

export function resetState() {
  memory = clone(DEFAULTS);
  try {
    localStorage.removeItem(KEY);
  } catch (error) {
    // Nothing to remove.
  }
}
