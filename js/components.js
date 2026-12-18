// Shared building blocks. Every app page calls mountShell() once,
// which adds the icons, top bar, navigation, menu and message area.
// The same navigation is written once here instead of on every page.

import { getState, updateState } from "./store.js";
import { dayLabel, timeRange } from "./dates.js";

/* ---------- Icons ---------- */

const ICONS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
  <symbol id="i-calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="16" rx="2"/><path d="M3.5 9.5h17M8 2.5v4M16 2.5v4M7.5 13h2M11 13h2M14.5 13h2M7.5 16.5h2M11 16.5h2M14.5 16.5h2"/></symbol>
  <symbol id="i-crew" viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="7" r="3.5"/><circle cx="7" cy="9" r="2.8"/><circle cx="25" cy="9" r="2.8"/><path d="M9.5 20.5c0-4 2.9-6.5 6.5-6.5s6.5 2.5 6.5 6.5M2 20.5c0-3.2 2.2-5.3 5-5.3 1.2 0 2.2.3 3 .9M30 20.5c0-3.2-2.2-5.3-5-5.3-1.2 0-2.2.3-3 .9"/></symbol>
  <symbol id="i-star" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6l-5.3 2.9 1.1-5.9L3.4 9.5l6-.8z"/></symbol>
  <symbol id="i-trophy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h10v5a5 5 0 0 1-10 0z"/><path d="M7 5.5H4.5v1.5A3 3 0 0 0 7.5 10M17 5.5h2.5v1.5a3 3 0 0 1-3 3"/><path d="M12 13.5v3.5M8.5 20.5h7l-.8-3.5H9.3z"/></symbol>
  <symbol id="i-ticket" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.5h23v3.2a2.3 2.3 0 0 0 0 4.6v3.2h-23v-3.2a2.3 2.3 0 0 0 0-4.6z"/><path d="M8 10h9M8 13.5h6M19.5 6.5v11"/></symbol>
  <symbol id="i-spark" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.9 6.2 6.1 2-6.1 2-1.9 6.3-1.9-6.3-6.1-2 6.1-2z"/></symbol>
  <symbol id="i-music" viewBox="0 0 24 24" fill="currentColor"><path d="M10 4.5v10.2A3.2 3.2 0 1 0 11.8 17.6V8.2l6.7-1.7v6.2a3.2 3.2 0 1 0 1.8 2.9V3z"/></symbol>
  <symbol id="i-notes" viewBox="0 0 24 24" fill="currentColor"><path d="M9 5.5v9.7A3 3 0 1 0 10.8 18V9.4l7.4-1.9v5.7a3 3 0 1 0 1.8 2.8V3.2z"/></symbol>
  <symbol id="i-dot" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></symbol>
  <symbol id="i-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/></symbol>
  <symbol id="i-compass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="9.5" r="3.3"/><path d="M5.8 18.6c1.3-2.6 3.6-4 6.2-4s4.9 1.4 6.2 4"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5L8 12l6.5 6.5"/></symbol>
  <symbol id="i-next" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 5.5L16 12l-6.5 6.5"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.6" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="3.6" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="3.6" cy="18" r="1.1" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></symbol>
  <symbol id="i-gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></symbol>
  <symbol id="i-help" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.2"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.7 2.5c-.7.3-1.1.9-1.1 1.6v.8"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.2"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".9" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-logout" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H14M10 12h10M16.5 8.5L20 12l-3.5 3.5"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></symbol>
  <symbol id="i-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".9" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.8"/><path d="M12 7v5l3.2 2"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></symbol>
</defs></svg>`;

export function icon(name, size = 22, width) {
  return `<svg width="${width || size}" height="${size}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
}

/* ---------- Safe text ---------- */

export function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ---------- Navigation ---------- */

const NAV = [
  { id: "home", label: "Home", href: "home.html", icon: icon("home", 22) },
  { id: "schedule", label: "Schedule", href: "schedule.html", icon: icon("calendar", 22) },
  { id: "crew", label: "Crew", href: "crew.html", icon: icon("crew", 22, 30) },
  { id: "discover", label: "Discover", href: "discover.html", icon: icon("compass", 22) },
  { id: "profile", label: "Profile", href: "profile.html", icon: icon("user", 22) },
];

const MORE = [
  { id: "settings", label: "Settings", href: "settings.html", icon: icon("gear", 20) },
  { id: "help", label: "Help & Support", href: "help.html", icon: icon("help", 20) },
];

function navLinks(current) {
  return NAV.map(
    (item) =>
      `<a class="nav-item" href="${item.href}"${item.id === current ? ' aria-current="page"' : ""}>${item.icon}<span>${item.label}</span></a>`
  ).join("");
}

function drawerLinks(current) {
  const link = (item) =>
    `<li><a class="drawer__link" href="${item.href}"${item.id === current ? ' aria-current="page"' : ""}>${item.icon}${item.label}</a></li>`;
  return `
    ${NAV.map(link).join("")}
    <li class="drawer__divider" role="presentation"></li>
    ${MORE.map(link).join("")}
    <li><button class="drawer__link js-logout" type="button" style="width:100%">${icon("logout", 20)}Log Out</button></li>`;
}

/**
 * Adds the shared layout to an app page.
 * The page's <body> sets: data-page (which nav item is active),
 * data-title (top bar title, optional) and data-back (where "Back" goes).
 */
export function mountShell() {
  const { page, title, back } = document.body.dataset;
  const app = document.querySelector(".app");
  const main = document.querySelector(".app__main");

  document.body.insertAdjacentHTML("afterbegin", `${ICONS}<a class="skip-link" href="#main">Skip to content</a>`);

  // Desktop sidebar
  app.insertAdjacentHTML(
    "afterbegin",
    `<nav class="sidebar" aria-label="Main">
      <a class="sidebar__brand" href="home.html" aria-label="YYZ Studios home">
        <span class="logo"><span class="logo__mark">YYZ✦</span><span class="logo__word">STUDIOS</span></span>
      </a>
      ${navLinks(page)}
      <div class="sidebar__footer">
        ${MORE.map((item) => `<a class="nav-item" href="${item.href}"${item.id === page ? ' aria-current="page"' : ""}>${item.icon}<span>${item.label}</span></a>`).join("")}
        <button class="nav-item js-logout" type="button">${icon("logout", 20)}<span>Log Out</span></button>
      </div>
    </nav>`
  );

  // Top bar (pages with a title)
  if (title) {
    main.insertAdjacentHTML(
      "afterbegin",
      `<header class="topbar">
        <a class="icon-button" href="${back || "home.html"}" aria-label="Back">${icon("back", 24)}</a>
        <p class="topbar__title">${escapeHTML(title)}</p>
        <button class="icon-button js-menu-open" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu">${icon("menu", 26)}</button>
      </header>`
    );
  }

  // Phone tab bar, menu drawer and message area
  document.body.insertAdjacentHTML(
    "beforeend",
    `<nav class="tabbar" aria-label="Main">${navLinks(page)}</nav>
    <div class="drawer" id="menu" aria-hidden="true">
      <div class="drawer__backdrop js-menu-close"></div>
      <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
        <div class="drawer__head">
          <span class="logo"><span class="logo__mark">YYZ✦</span><span class="logo__word">STUDIOS</span></span>
          <button class="icon-button js-menu-close" type="button" aria-label="Close menu">${icon("close", 22)}</button>
        </div>
        <ul class="drawer__list">${drawerLinks(page)}</ul>
      </div>
    </div>
    <div class="toast" role="status" aria-live="polite"></div>`
  );

  setUpMenu();
  document.querySelectorAll(".js-logout").forEach((button) => button.addEventListener("click", logOut));
}

function setUpMenu() {
  const drawer = document.getElementById("menu");
  const openButton = document.querySelector(".js-menu-open");
  if (!drawer || !openButton) return;

  const open = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    openButton.setAttribute("aria-expanded", "true");
    drawer.querySelector(".drawer__link").focus();
  };
  const close = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    openButton.setAttribute("aria-expanded", "false");
    openButton.focus();
  };

  openButton.addEventListener("click", open);
  drawer.querySelectorAll(".js-menu-close").forEach((el) => el.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) close();
  });
}

export function logOut() {
  updateState((state) => {
    state.user.signedIn = false;
  });
  window.location.href = "index.html";
}

/* ---------- Message (toast) ---------- */

let toastTimer;

export function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

/* ---------- Event card ---------- */

const KIND_ICON = {
  class: ["ticket", 24, 28],
  workshop: ["spark", 22],
  crew: ["crew", 22, 30],
  performance: ["star", 24],
  competition: ["trophy", 24],
};

const TYPE_LABEL = { class: "CLASS", crew: "CREW", event: "EVENT" };

/**
 * One card design for every event in the app.
 * options.overlapWith: titles of events this one clashes with
 * options.showDate: show "Today" / "Tomorrow" / date above the time
 */
export function eventCard(event, options = {}) {
  const [name, size, width] = KIND_ICON[event.kind] || KIND_ICON.class;
  const clash = options.overlapWith && options.overlapWith.length
    ? `<p class="warning">${icon("warning", 13)}Overlaps with ${escapeHTML(options.overlapWith.join(", "))}</p>`
    : "";
  const remove = event.source === "user"
    ? `<button class="event__remove js-remove" type="button" data-id="${escapeHTML(event.id)}">Remove<span class="visually-hidden"> ${escapeHTML(event.title)}</span></button>`
    : "";

  return `
    <li class="card event event--${event.type}">
      <span class="event__icon">${icon(name, size, width)}</span>
      <div class="event__body">
        <h3 class="event__title">${escapeHTML(event.title)}</h3>
        ${options.showDate === false ? "" : `<p class="event__meta">${dayLabel(event.date)}</p>`}
        <p class="event__meta">${timeRange(event.start, event.end)}</p>
        <p class="event__meta">${escapeHTML(event.place || "")}</p>
        ${clash}
      </div>
      <div class="event__side">
        <span class="tag">${TYPE_LABEL[event.type]}</span>
        ${remove}
      </div>
    </li>`;
}

/* ---------- Forms ---------- */

/** Shows or clears an error message under a field. */
export function setFieldError(input, message) {
  const error = document.getElementById(`${input.id}-error`);
  if (message) {
    input.setAttribute("aria-invalid", "true");
    if (error) error.textContent = message;
  } else {
    input.removeAttribute("aria-invalid");
    if (error) error.textContent = "";
  }
  return !message;
}

/** Checks a field with the browser's built-in rules and a friendly message. */
export function checkField(input, messages = {}) {
  const v = input.validity;
  let message = "";
  if (v.valueMissing) message = messages.required || "Please fill in this field.";
  else if (v.typeMismatch) message = messages.type || "Please check the format.";
  else if (v.tooShort) message = messages.short || `Please use at least ${input.minLength} characters.`;
  else if (v.rangeUnderflow || v.rangeOverflow) message = messages.range || "Please choose a number in the allowed range.";
  return setFieldError(input, message);
}

export function userName() {
  return getState().user.name || "Dancer";
}
