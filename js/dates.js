// Date and time helpers used across the app.
// Dates are stored as "YYYY-MM-DD" and times as "HH:MM" (24-hour).

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function today() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function toISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function fromISO(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function todayISO() {
  return toISO(today());
}

export function isoFromOffset(days) {
  return toISO(addDays(today(), days));
}

// "Today", "Tomorrow" or "Mon, Dec 21"
export function dayLabel(iso) {
  const diff = Math.round((fromISO(iso) - today()) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  const d = fromISO(iso);
  return `${DAY_NAMES[d.getDay()].slice(0, 3)}, ${MONTH_NAMES[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
}

// "Friday, December 18"
export function longDay(iso) {
  const d = fromISO(iso);
  return `${DAY_NAMES[d.getDay()]}, ${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
}

export function monthTitle(date) {
  return `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
}

export function shortDayName(index) {
  return DAY_NAMES[index].slice(0, 3);
}

export function toMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// "17:00" → "5:00 PM"; "24:00" → "12:00 AM"
export function formatTime(time) {
  const [h, m] = time.split(":").map(Number);
  const hour24 = h % 24;
  const suffix = hour24 < 12 ? "AM" : "PM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function timeRange(start, end) {
  return `${formatTime(start)} – ${formatTime(end)}`;
}

// Two events overlap when they are on the same day and their times cross.
export function overlaps(a, b) {
  return (
    a.date === b.date &&
    toMinutes(a.start) < toMinutes(b.end) &&
    toMinutes(b.start) < toMinutes(a.end)
  );
}

export function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

// Start of the week (Sunday) for a given date.
export function startOfWeek(date) {
  return addDays(date, -date.getDay());
}
