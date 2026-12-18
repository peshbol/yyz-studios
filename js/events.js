// Brings all events together in one list: the sample schedule,
// events the user added, classes they signed up for and shows
// they bought tickets for. Every page reads events from here.

import { SEED_EVENTS, LISTINGS } from "./data.js";
import { getState } from "./store.js";
import { isoFromOffset, overlaps, toMinutes } from "./dates.js";

function fromListing(listing) {
  const isShow = listing.action === "tickets";
  return {
    id: `listing-${listing.id}`,
    listingId: listing.id,
    title: listing.title,
    date: isoFromOffset(listing.day),
    start: listing.start,
    end: listing.end,
    place: listing.place,
    type: isShow ? "event" : "class",
    kind: isShow ? "performance" : listing.group === "workshops" ? "workshop" : "class",
    source: "listing",
  };
}

export function getListing(id) {
  return LISTINGS.find((item) => item.id === id) || null;
}

export function listingDate(listing) {
  return isoFromOffset(listing.day);
}

export function getAllEvents() {
  const state = getState();

  const seeded = SEED_EVENTS.map((e) => ({ ...e, date: isoFromOffset(e.day), source: "seed" }));
  const added = state.userEvents.map((e) => ({ ...e, source: "user" }));
  const joined = LISTINGS
    .filter((l) => state.signups.includes(l.id) || state.tickets[l.id])
    .map(fromListing);

  return [...seeded, ...added, ...joined].sort(
    (a, b) => a.date.localeCompare(b.date) || toMinutes(a.start) - toMinutes(b.start)
  );
}

// Returns a map: event id → titles of the events it overlaps with.
export function findOverlaps(events) {
  const result = {};
  events.forEach((a) => {
    events.forEach((b) => {
      if (a.id !== b.id && overlaps(a, b)) {
        (result[a.id] = result[a.id] || []).push(b.title);
      }
    });
  });
  return result;
}

// Events the user will see for the crew they picked.
export function crewEvents(events, crewId) {
  return events.filter((e) => e.crewId === crewId);
}
