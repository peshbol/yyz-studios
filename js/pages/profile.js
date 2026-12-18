// Profile: name, a short summary of the week, and shortcuts.

import { mountShell, logOut, userName } from "../components.js";
import { getAllEvents } from "../events.js";
import { getState } from "../store.js";
import { todayISO, isoFromOffset } from "../dates.js";

mountShell();

const state = getState();
const week = getAllEvents().filter((e) => e.date >= todayISO() && e.date <= isoFromOffset(6));
const joined = state.signups.length + Object.keys(state.tickets).length;

document.querySelector(".js-name").textContent = userName();

document.querySelector(".js-stats").innerHTML = `
  <div><strong>${week.length}</strong>This week</div>
  <div><strong>${week.filter((e) => e.type === "crew").length}</strong>Rehearsals</div>
  <div><strong>${joined}</strong>Booked</div>`;

document.querySelector(".js-logout-main").addEventListener("click", logOut);
