// Home: greeting, activity summary and the next upcoming events.

import { mountShell, eventCard, icon, userName, escapeHTML } from "../components.js";
import { getAllEvents, findOverlaps } from "../events.js";
import { todayISO, greeting } from "../dates.js";

mountShell();

const SHOW = 6; // how many events the list shows

const all = getAllEvents();
const upcoming = all.filter((e) => e.date >= todayISO());
const clashes = findOverlaps(all);

// Each tile counts a group of events and filters the list below it.
const TILES = [
  { id: "today", label: "Today’s schedule", icon: icon("calendar", 22), title: "Today", test: (e) => e.date === todayISO() },
  { id: "crew", label: "Crew events", icon: icon("crew", 22, 30), title: "Crew events", test: (e) => Boolean(e.crewId) },
  { id: "performance", label: "Performances", icon: icon("star", 22), title: "Performances", test: (e) => e.kind === "performance" },
  { id: "competition", label: "Competitions", icon: icon("trophy", 22), title: "Competitions", test: (e) => e.kind === "competition" },
];

let active = null;

document.querySelector(".js-greeting").innerHTML =
  `${greeting()}, ${escapeHTML(userName())}! <span aria-hidden="true">👋</span>`;

const tilesEl = document.querySelector(".js-tiles");
tilesEl.innerHTML = TILES.map((tile) => {
  const count = upcoming.filter(tile.test).length;
  return `<li>
      <button class="card tile" type="button" data-tile="${tile.id}" aria-pressed="false">
        <span class="tile__icon">${tile.icon}</span>
        <span class="tile__count">${count}</span>
        <span class="tile__label">${tile.label}</span>
      </button>
    </li>`;
}).join("");

tilesEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tile]");
  if (!button) return;
  active = active === button.dataset.tile ? null : button.dataset.tile;
  tilesEl.querySelectorAll("[data-tile]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tile === active)));
  render();
});

function render() {
  const tile = TILES.find((t) => t.id === active);
  const list = tile ? upcoming.filter(tile.test) : upcoming.slice(0, SHOW);
  document.querySelector(".js-events-title").textContent = tile ? tile.title : "Upcoming events";

  const listEl = document.querySelector(".js-events");
  listEl.innerHTML = list.length
    ? list.map((e) => eventCard(e, { overlapWith: clashes[e.id] })).join("")
    : `<li class="card empty">Nothing here yet. <a href="discover.html">Find a class</a> or <a href="schedule.html">add an event</a>.</li>`;
}

render();
