// Schedule: week or month calendar, events grouped by day,
// overlap warnings, and a form to add or remove your own events.

import { mountShell, eventCard, showToast, checkField, setFieldError } from "../components.js";
import { getAllEvents, findOverlaps, crewEvents } from "../events.js";
import { getState, updateState } from "../store.js";
import { CREWS } from "../data.js";
import {
  today, addDays, toISO, fromISO, todayISO, longDay, monthTitle,
  shortDayName, startOfWeek, toMinutes,
} from "../dates.js";

mountShell();

const params = new URLSearchParams(window.location.search);
const state = getState();

const view = {
  who: params.get("view") === "crew" ? "crew" : "mine",
  mode: state.settings.defaultView === "month" ? "month" : "week",
  cursor: params.get("date") ? fromISO(params.get("date")) : today(),
  selected: params.get("date") || todayISO(),
};

const el = {
  month: document.querySelector(".js-month"),
  weekdays: document.querySelector(".js-weekdays"),
  days: document.querySelector(".js-days"),
  toggle: document.querySelector(".js-toggle"),
  prev: document.querySelector(".js-prev"),
  next: document.querySelector(".js-next"),
  agenda: document.querySelector(".js-agenda"),
};

el.weekdays.innerHTML = [0, 1, 2, 3, 4, 5, 6]
  .map((i) => `<span class="calendar__weekday">${shortDayName(i)}</span>`)
  .join("");

/* ---------- Which events and days to show ---------- */

function visibleEvents() {
  const all = getAllEvents();
  return view.who === "crew" ? crewEvents(all, getState().crewId) : all;
}

function visibleDays() {
  if (view.mode === "week") {
    const start = startOfWeek(view.cursor);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }
  const first = new Date(view.cursor.getFullYear(), view.cursor.getMonth(), 1);
  const last = new Date(view.cursor.getFullYear(), view.cursor.getMonth() + 1, 0);
  const start = startOfWeek(first);
  const end = addDays(startOfWeek(last), 6);
  const days = [];
  for (let d = start; d <= end; d = addDays(d, 1)) days.push(d);
  return days;
}

/* ---------- Drawing ---------- */

function render() {
  const events = visibleEvents();
  const clashes = findOverlaps(getAllEvents());
  const days = visibleDays();
  const month = view.cursor.getMonth();

  el.month.textContent = monthTitle(view.cursor);
  el.toggle.textContent = view.mode === "week" ? "View full month" : "Show one week";
  el.prev.setAttribute("aria-label", view.mode === "week" ? "Previous week" : "Previous month");
  el.next.setAttribute("aria-label", view.mode === "week" ? "Next week" : "Next month");

  // Calendar days
  el.days.innerHTML = days.map((date) => {
    const iso = toISO(date);
    const dayEvents = events.filter((e) => e.date === iso);
    const classes = ["calendar__day"];
    if (view.mode === "month" && date.getMonth() !== month) classes.push("is-other-month");
    if (iso === todayISO()) classes.push("is-today");
    if (dayEvents.length) classes.push("has-events");
    if (dayEvents.some((e) => clashes[e.id])) classes.push("has-overlap");
    const label = `${longDay(iso)}, ${dayEvents.length} ${dayEvents.length === 1 ? "event" : "events"}`;
    return `<button class="${classes.join(" ")}" type="button" data-date="${iso}" aria-pressed="${iso === view.selected}" aria-label="${label}">${date.getDate()}</button>`;
  }).join("");

  // Agenda: days in view that have events, plus the selected day.
  const inRange = days
    .map(toISO)
    .filter((iso) => view.mode === "week" || fromISO(iso).getMonth() === month);
  const groups = inRange.filter((iso) => iso === view.selected || events.some((e) => e.date === iso));

  const crewName = CREWS[getState().crewId].name;
  const intro = view.who === "crew"
    ? `<p class="page__intro">Showing events for <strong>${crewName}</strong>. <a href="crew.html">Change crew</a></p>`
    : "";

  el.agenda.innerHTML = intro + (groups.length
    ? groups.map((iso) => {
        const list = events.filter((e) => e.date === iso);
        return `<div class="day-group${iso === view.selected ? " is-selected" : ""}" id="day-${iso}">
          <h2 class="day-group__title">${longDay(iso)}</h2>
          <ul class="event-list">${list.length
            ? list.map((e) => eventCard(e, { overlapWith: clashes[e.id] })).join("")
            : `<li class="card empty">No events on this day.</li>`}</ul>
        </div>`;
      }).join("")
    : `<p class="card empty">No events in this ${view.mode}.</p>`);
}

/* ---------- Interactions ---------- */

document.querySelectorAll(".js-view").forEach((button) => {
  button.setAttribute("aria-pressed", String(button.dataset.view === view.who));
  button.addEventListener("click", () => {
    view.who = button.dataset.view;
    document.querySelectorAll(".js-view").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    render();
  });
});

el.days.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button) return;
  view.selected = button.dataset.date;
  render();
  const group = document.getElementById(`day-${view.selected}`);
  if (group) group.scrollIntoView({ behavior: "smooth", block: "start" });
});

el.prev.addEventListener("click", () => move(-1));
el.next.addEventListener("click", () => move(1));

function move(step) {
  view.cursor = view.mode === "week"
    ? addDays(view.cursor, step * 7)
    : new Date(view.cursor.getFullYear(), view.cursor.getMonth() + step, 1);
  render();
}

el.toggle.addEventListener("click", () => {
  view.mode = view.mode === "week" ? "month" : "week";
  view.cursor = fromISO(view.selected);
  render();
});

// Remove an event the user added
el.agenda.addEventListener("click", (event) => {
  const button = event.target.closest(".js-remove");
  if (!button) return;
  updateState((s) => {
    s.userEvents = s.userEvents.filter((e) => e.id !== button.dataset.id);
  });
  showToast("Event removed.");
  render();
});

/* ---------- Add Event form ---------- */

const dialog = document.getElementById("add-dialog");
const form = document.getElementById("add-form");
const fields = {
  title: document.getElementById("ev-title"),
  type: document.getElementById("ev-type"),
  date: document.getElementById("ev-date"),
  start: document.getElementById("ev-start"),
  end: document.getElementById("ev-end"),
  place: document.getElementById("ev-place"),
};

document.querySelector(".js-add").addEventListener("click", () => {
  form.reset();
  fields.date.value = view.selected;
  [fields.title, fields.date, fields.start, fields.end].forEach((input) => setFieldError(input, ""));
  dialog.showModal();
  fields.title.focus();
});

document.querySelectorAll(".js-cancel").forEach((button) =>
  button.addEventListener("click", () => dialog.close())
);

function validateForm() {
  const ok = [
    checkField(fields.title, { required: "Please give the event a name." }),
    checkField(fields.date, { required: "Please choose a date." }),
    checkField(fields.start, { required: "Please choose a start time." }),
    checkField(fields.end, { required: "Please choose an end time." }),
  ];
  if (fields.start.value && fields.end.value && toMinutes(fields.end.value) <= toMinutes(fields.start.value)) {
    ok.push(setFieldError(fields.end, "The end time must be after the start time."));
  }
  return !ok.includes(false);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm()) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const type = fields.type.value;
  const newEvent = {
    id: `u${Date.now()}`,
    title: fields.title.value.trim(),
    type,
    kind: type === "crew" ? "crew" : type === "event" ? "performance" : "class",
    date: fields.date.value,
    start: fields.start.value,
    end: fields.end.value,
    place: fields.place.value.trim(),
  };
  if (type === "crew") newEvent.crewId = getState().crewId;

  updateState((s) => s.userEvents.push(newEvent));
  dialog.close();

  view.selected = newEvent.date;
  view.cursor = fromISO(newEvent.date);
  render();

  const clash = findOverlaps(getAllEvents())[newEvent.id];
  if (clash && getState().settings.overlapAlerts) {
    showToast(`Added. Heads up: it overlaps with ${clash.join(", ")}.`);
  } else {
    showToast(`“${newEvent.title}” was added to ${longDay(newEvent.date)}.`);
  }
});

render();
