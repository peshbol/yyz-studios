// Details for one Discover listing: details.html?id=ballet-basics
// Classes and workshops can be added to the schedule.
// Shows and competitions have a ticket form.

import { mountShell, icon, escapeHTML, showToast, checkField } from "../components.js";
import { getListing, listingDate, getAllEvents } from "../events.js";
import { getState, updateState } from "../store.js";
import { GROUP_LABELS, STYLES } from "../data.js";
import { longDay, timeRange, overlaps } from "../dates.js";

mountShell();

const id = new URLSearchParams(window.location.search).get("id");
const listing = getListing(id);
const main = document.getElementById("main");

if (!listing) {
  main.innerHTML = `
    <div class="page-head">
      <h1>We couldn’t find that class</h1>
      <p>It may have been removed, or the link is incomplete.</p>
    </div>
    <a class="btn btn--primary" href="discover.html">Back to Discover</a>`;
} else {
  document.title = `${listing.title} – YYZ Studios`;
  document.querySelector('meta[name="description"]').setAttribute("content", listing.description);
  document.querySelector(".topbar__title").textContent = GROUP_LABELS[listing.group];
  render();
}

function price(text) {
  const match = text.match(/\$(\d+)/);
  return match ? Number(match[1]) : 0;
}

// Events already in the schedule that clash with this listing.
function clashes() {
  const date = listingDate(listing);
  const self = { date, start: listing.start, end: listing.end };
  return getAllEvents().filter((e) => e.listingId !== listing.id && overlaps(e, self));
}

function render() {
  const state = getState();
  const date = listingDate(listing);
  const style = STYLES.find((s) => s.id === listing.style);
  const added = state.signups.includes(listing.id);
  const tickets = state.tickets[listing.id] || 0;
  const clash = clashes();
  const clashNote = clash.length
    ? `<p class="warning">${icon("warning", 13)}Overlaps with ${escapeHTML(clash.map((e) => e.title).join(", "))}</p>`
    : "";

  const hero = `
    <header class="details-hero">
      <span class="feature__label">${listing.online ? "Online tutorial" : GROUP_LABELS[listing.group]}${style ? ` · ${style.name}` : ""}</span>
      <h1>${escapeHTML(listing.title)}</h1>
    </header>`;

  let action;
  if (listing.action === "signup") {
    action = added
      ? `<p class="form__status">${icon("check", 14)} This is in your schedule.</p>
         <a class="btn btn--primary btn--block section" href="schedule.html?date=${date}">See it in your schedule</a>
         <button class="btn btn--danger btn--block section js-leave" type="button">Remove from my schedule</button>`
      : `${clashNote}
         <button class="btn btn--primary btn--block section js-join" type="button">${icon("plus", 18)}Add to my schedule</button>
         <p class="field__hint section">You can remove it later at any time.</p>`;
  } else {
    action = tickets
      ? `<p class="form__status">${icon("check", 14)} You have ${tickets} ${tickets === 1 ? "ticket" : "tickets"}. It’s in your schedule.</p>
         <a class="btn btn--primary btn--block section" href="schedule.html?date=${date}">See it in your schedule</a>
         <button class="btn btn--danger btn--block section js-cancel-tickets" type="button">Cancel my tickets</button>`
      : `${clashNote}
         <form class="form section js-ticket-form" novalidate>
           <div class="field">
             <label class="field__label" for="qty">Number of tickets</label>
             <input class="input" id="qty" type="number" min="1" max="6" value="1" required inputmode="numeric">
             <p class="field__hint">Up to 6 tickets per person.</p>
             <p class="field__error" id="qty-error"></p>
           </div>
           <p class="js-total"><strong>Total: $${price(listing.price)}</strong></p>
           <button class="btn btn--primary btn--block" type="submit">Get Tickets</button>
           <p class="field__hint">This is a prototype. No payment is taken.</p>
         </form>`;
  }

  main.innerHTML = `
    <div class="details-layout">
      <div>
        <ul class="card details-facts">
          <li>${icon("calendar", 20)}${longDay(date)}</li>
          <li>${icon("clock", 20)}${timeRange(listing.start, listing.end)}</li>
          <li>${icon("pin", 20)}${escapeHTML(listing.place)}</li>
          <li>${icon("ticket", 20, 24)}${escapeHTML(listing.price)}</li>
        </ul>
        <section class="section">
          <h2 class="section__head">What to expect</h2>
          <p>${escapeHTML(listing.description)}</p>
        </section>
      </div>
      <aside class="card panel section" aria-label="Book">${action}</aside>
    </div>
    <p class="section"><a href="discover.html">${icon("back", 14)} Back to Discover</a></p>`;

  // Hero sits above the page content, full width
  const existing = document.querySelector(".details-hero");
  if (existing) existing.remove();
  main.insertAdjacentHTML("beforebegin", hero);

  wire();
}

function wire() {
  const join = main.querySelector(".js-join");
  if (join) join.addEventListener("click", () => {
    updateState((s) => { if (!s.signups.includes(listing.id)) s.signups.push(listing.id); });
    showToast(`${listing.title} was added to your schedule.`);
    render();
  });

  const leave = main.querySelector(".js-leave");
  if (leave) leave.addEventListener("click", () => {
    updateState((s) => { s.signups = s.signups.filter((x) => x !== listing.id); });
    showToast(`${listing.title} was removed from your schedule.`);
    render();
  });

  const cancel = main.querySelector(".js-cancel-tickets");
  if (cancel) cancel.addEventListener("click", () => {
    updateState((s) => { delete s.tickets[listing.id]; });
    showToast("Your tickets were cancelled.");
    render();
  });

  const form = main.querySelector(".js-ticket-form");
  if (form) {
    const qty = form.querySelector("#qty");
    const total = form.querySelector(".js-total");
    qty.addEventListener("input", () => {
      const n = Math.max(0, Number(qty.value) || 0);
      total.innerHTML = `<strong>Total: $${n * price(listing.price)}</strong>`;
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const ok = checkField(qty, { required: "Please choose how many tickets.", range: "Please choose between 1 and 6 tickets." });
      if (!ok || !Number.isInteger(Number(qty.value))) {
        qty.focus();
        return;
      }
      updateState((s) => { s.tickets[listing.id] = Number(qty.value); });
      showToast("Tickets saved. The show is now in your schedule.");
      render();
    });
  }
}
