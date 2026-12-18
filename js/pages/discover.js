// Discover: search and filter classes, workshops and events.
// Each card links to its details page.

import { mountShell, icon, escapeHTML } from "../components.js";
import { LISTINGS, STYLES, GROUP_LABELS } from "../data.js";
import { listingDate } from "../events.js";
import { getState } from "../store.js";
import { dayLabel, formatTime } from "../dates.js";

mountShell();

const filters = { group: "classes", style: null, text: "" };

/** Card for one class, workshop or event. */
function listingCard(listing) {
  const state = getState();
  const joined = state.signups.includes(listing.id) || state.tickets[listing.id];
  const tone = listing.group === "competitions" ? "event" : listing.online ? "online" : "class";
  const action = listing.action === "tickets" ? "Buy Tickets" : "See Details";
  return `
    <li class="feature feature--${tone}">
      <span class="feature__label">${listing.online ? "Online tutorial" : GROUP_LABELS[listing.group]}</span>
      <h3 class="feature__title">${escapeHTML(listing.title)}</h3>
      <p class="feature__meta">${dayLabel(listingDate(listing))} · ${formatTime(listing.start)} · ${escapeHTML(listing.place)}</p>
      <div class="feature__actions">
        <a class="btn btn--dark btn--small" href="details.html?id=${listing.id}">${action}<span class="visually-hidden"> for ${escapeHTML(listing.title)}</span></a>
        ${joined ? `<span class="feature__done">${icon("check", 14)}In your schedule</span>` : ""}
      </div>
    </li>`;
}

function matches(listing) {
  if (filters.group && listing.group !== filters.group) return false;
  if (filters.style && listing.style !== filters.style) return false;
  if (filters.text) {
    const style = STYLES.find((s) => s.id === listing.style);
    const haystack = `${listing.title} ${listing.place} ${style ? style.name : ""}`.toLowerCase();
    if (!haystack.includes(filters.text)) return false;
  }
  return true;
}

function renderCategories() {
  document.querySelector(".js-categories").innerHTML = STYLES.map((style) => `
    <li>
      <button class="card category" type="button" data-style="${style.id}" aria-pressed="${filters.style === style.id}">
        <span class="category__icon">${icon(style.icon, 20)}</span>
        ${style.name}
      </button>
    </li>`).join("");
}

function renderResults() {
  const list = LISTINGS.filter(matches);
  const style = STYLES.find((s) => s.id === filters.style);
  const groupName = { classes: "Classes", workshops: "Workshops", competitions: "Competitions" }[filters.group] || "Everything";

  let title = style ? `${style.name}: ${groupName.toLowerCase()}` : groupName;
  if (filters.text) title = `Results for “${filters.text}”`;
  document.querySelector(".js-results-title").textContent = title;

  document.querySelector(".js-results").innerHTML = list.length
    ? list.map(listingCard).join("")
    : `<li class="card empty">Nothing matches yet. Try another style or <button class="section__link js-clear" type="button">clear the filters</button>.</li>`;
}

function renderFeatured() {
  document.querySelector(".js-online").innerHTML = LISTINGS.filter((l) => l.online).map(listingCard).join("");
  document.querySelector(".js-upcoming").innerHTML = LISTINGS.filter((l) => l.group === "competitions").map(listingCard).join("");
}

function setGroup(group) {
  filters.group = group;
  document.querySelectorAll(".js-group").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.group === group)));
  renderResults();
}

function goToResults() {
  document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Interactions ---------- */

document.querySelectorAll(".js-group").forEach((button) =>
  button.addEventListener("click", () => setGroup(button.dataset.group))
);

document.querySelector(".js-categories").addEventListener("click", (event) => {
  const button = event.target.closest("[data-style]");
  if (!button) return;
  filters.style = filters.style === button.dataset.style ? null : button.dataset.style;
  renderCategories();
  renderResults();
});

document.querySelector(".js-all-styles").addEventListener("click", () => {
  filters.style = null;
  renderCategories();
  renderResults();
});

// Pressing Enter in the search box jumps to the results instead of reloading the page.
document.querySelector(".js-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  goToResults();
});

document.querySelector(".js-search").addEventListener("input", (event) => {
  filters.text = event.target.value.trim().toLowerCase();
  // Search across every type and style, so nothing is hidden by a filter.
  filters.group = filters.text ? null : filters.group || "classes";
  if (filters.text) filters.style = null;
  document.querySelectorAll(".js-group").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.group === filters.group)));
  renderCategories();
  renderResults();
});

document.querySelector(".js-results").addEventListener("click", (event) => {
  if (!event.target.closest(".js-clear")) return;
  filters.style = null;
  filters.text = "";
  document.querySelector(".js-search").value = "";
  renderCategories();
  setGroup("classes");
});

document.querySelector(".js-see-workshops").addEventListener("click", () => {
  setGroup("workshops");
  goToResults();
});

document.querySelector(".js-see-events").addEventListener("click", () => {
  setGroup("competitions");
  goToResults();
});

renderCategories();
renderResults();
renderFeatured();
