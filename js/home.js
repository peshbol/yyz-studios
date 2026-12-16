// YYZ Studios – Home screen
// Sample data for the interim build. In the final app this would come from the studio's schedule.

const events = [
  {
    title: "Int/adv Choreography",
    when: "Today",
    time: "5:00 PM – 6:00 PM",
    place: "The Dance Studio · Studio 2",
    type: "class",
    kind: "class",
    today: true,
  },
  {
    title: "YYZ Rehearsal",
    when: "Today",
    time: "7:00 PM – 8:30 PM",
    place: "Cre8 · Studio 1",
    type: "crew",
    kind: "crew",
    today: true,
  },
  {
    title: "Tech Rehearsal",
    when: "11/17/26",
    time: "3:00 PM – 3:10 PM",
    place: "MOD Club",
    type: "event",
    kind: "performance",
    today: false,
  },
  {
    title: "Performance",
    when: "11/17/26",
    time: "8:00 PM – 12:00 AM",
    place: "MOD Club",
    type: "event",
    kind: "performance",
    today: false,
  },
  {
    title: "Competition",
    when: "01/30/27",
    time: "9:00 AM – 5:00 PM",
    place: "Metro Convention Centre",
    type: "event",
    kind: "competition",
    today: false,
  },
  {
    title: "Competition",
    when: "01/31/27",
    time: "9:00 AM – 5:00 PM",
    place: "Metro Convention Centre",
    type: "event",
    kind: "competition",
    today: false,
  },
];

// Which icon each event uses, matching the wireframe.
const iconFor = {
  class: { id: "i-ticket", w: 28, h: 24 },
  crew: { id: "i-crew", w: 30, h: 22 },
  performance: { id: "i-star", w: 24, h: 24 },
  competition: { id: "i-trophy", w: 24, h: 24 },
};

const tagLabel = { class: "CLASS", crew: "CREW", event: "EVENT" };

const list = document.getElementById("events");
const tiles = document.querySelectorAll(".tile");
const viewAll = document.getElementById("view-all");
const toast = document.getElementById("toast");

let activeFilter = null;

function matches(event, filter) {
  if (!filter) return true;
  if (filter === "today") return event.today;
  if (filter === "crew") return event.type === "crew";
  return event.kind === filter;
}

function renderEvents() {
  const shown = events.filter((e) => matches(e, activeFilter));
  list.innerHTML = "";

  if (shown.length === 0) {
    list.innerHTML = '<li class="events__empty">Nothing here yet.</li>';
    return;
  }

  shown.forEach((e) => {
    const icon = iconFor[e.kind];
    const li = document.createElement("li");
    li.className = `event event--${e.type}`;
    li.innerHTML = `
      <span class="event__icon"><svg width="${icon.w}" height="${icon.h}" aria-hidden="true"><use href="#${icon.id}"/></svg></span>
      <div class="event__body">
        <h3 class="event__title">${e.title}</h3>
        <p class="event__meta">${e.when}</p>
        <p class="event__meta">${e.time}</p>
        <p class="event__place">${e.place}</p>
      </div>
      <span class="event__tag">${tagLabel[e.type]}</span>
    `;
    list.appendChild(li);
  });
}

function renderCounts() {
  document.querySelector('[data-count="today"]').textContent = events.filter((e) => e.today).length;
  document.querySelector('[data-count="performance"]').textContent = events.filter((e) => e.kind === "performance").length;
  document.querySelector('[data-count="competition"]').textContent = events.filter((e) => e.kind === "competition").length;
}

function setFilter(filter) {
  activeFilter = activeFilter === filter ? null : filter;
  tiles.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.filter === activeFilter)));
  renderEvents();
}

tiles.forEach((tile) => tile.addEventListener("click", () => setFilter(tile.dataset.filter)));
viewAll.addEventListener("click", () => setFilter(null));

// Screens that are designed in Figma but not coded yet.
let toastTimer;
document.querySelectorAll("[data-soon]").forEach((el) => {
  el.addEventListener("click", () => {
    toast.textContent = `${el.dataset.soon} is designed and will be coded for the final project.`;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  });
});

renderCounts();
renderEvents();
