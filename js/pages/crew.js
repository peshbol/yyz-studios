// Crew: the chosen crew's upcoming events and members,
// with a dialog to switch to another crew.

import { mountShell, eventCard, showToast } from "../components.js";
import { getAllEvents, findOverlaps, crewEvents } from "../events.js";
import { getState, updateState } from "../store.js";
import { CREWS } from "../data.js";
import { todayISO } from "../dates.js";

mountShell();

const SHOW = 3;

function render() {
  const crew = CREWS[getState().crewId];
  const all = getAllEvents();
  const clashes = findOverlaps(all);
  const upcoming = crewEvents(all, crew.id).filter((e) => e.date >= todayISO()).slice(0, SHOW);

  document.querySelector(".js-crew-name").textContent = crew.name;
  document.querySelector(".js-crew-meta").textContent = `${crew.members} members · ${crew.blurb}`;

  document.querySelector(".js-crew-events").innerHTML = upcoming.length
    ? upcoming.map((e) => eventCard(e, { overlapWith: clashes[e.id] })).join("")
    : `<li class="card empty">No crew events coming up.</li>`;

  const others = crew.members - crew.initials.length;
  document.querySelector(".js-members").innerHTML =
    crew.initials.map((initials) => `<span class="avatar" role="img" aria-label="Member ${initials}">${initials}</span>`).join("") +
    `<span class="avatar" role="img" aria-label="${others} more members">+${others}</span>`;

  document.querySelector(".js-crew-options").innerHTML = Object.values(CREWS).map((c) => `
    <li>
      <button class="card crew-option" type="button" role="radio" data-crew="${c.id}" aria-checked="${c.id === crew.id}">
        <span class="avatar" aria-hidden="true">${c.name.slice(0, 2).toUpperCase()}</span>
        <span class="row-link__text">
          <span class="row-link__title">${c.name}</span>
          <span class="row-link__sub">${c.members} members</span>
        </span>
      </button>
    </li>`).join("");
}

const dialog = document.getElementById("switch-dialog");

document.querySelector(".js-switch").addEventListener("click", () => {
  dialog.showModal();
  dialog.querySelector('[aria-checked="true"]').focus();
});

dialog.querySelector(".js-close").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  const option = event.target.closest("[data-crew]");
  if (!option) return;
  updateState((state) => {
    state.crewId = option.dataset.crew;
  });
  dialog.close();
  render();
  showToast(`Now showing ${CREWS[option.dataset.crew].name}.`);
});

render();
