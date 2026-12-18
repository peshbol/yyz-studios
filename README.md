# YYZ Studios

**Plan. Dance. Repeat.**

YYZ Studios is a schedule app for dancers. It puts classes, crew rehearsals, performances and competitions in one place, and warns you when two of them overlap.

Live prototype: https://peshbol.github.io/yyz-studios/

## Screens

| Page | What you can do |
| --- | --- |
| `index.html` | Welcome screen |
| `signin.html` | Sign in, or create an account (`?mode=create`) |
| `home.html` | Greeting, activity summary and upcoming events. Tap a tile to filter. |
| `schedule.html` | Week or month calendar, events by day, overlap warnings, add and remove events |
| `crew.html` | Your crew's events and members. Switch between crews. |
| `discover.html` | Search and filter classes, workshops and events |
| `details.html?id=…` | Details for one class or event. Add a class to your schedule, or get tickets for a show. |
| `profile.html` | Your profile and shortcuts |
| `settings.html` | Name, notification switches, calendar preference, reset data |
| `help.html` | Common questions, contact form, about the app |

## How the user journey connects

1. Welcome → Create account → Home
2. Discover → a class → **Add to my schedule** → it appears on Home and Schedule
3. Schedule → **Add Event** → a red warning shows if it overlaps with something
4. My Crew → **Switch Crew** → the crew schedule changes
5. Settings → change your name → the Home greeting changes

Changes are saved in the browser (localStorage), so they carry from page to page.

## How the code is organized

```
css/
  base.css          colours, type, page layout
  components.css    shared parts: top bar, navigation, buttons, cards, forms
  pages.css         styles for one page only
js/
  components.js     shared layout (navigation, menu), event card, form checks
  data.js           sample schedule, crews, classes and events
  dates.js          date and time helpers
  events.js         combines all events and finds overlaps
  store.js          saves the user's changes
  pages/            one small script per page
images/             four photos, each under 30 KB
```

Each page only holds its own content. Navigation, the menu and the event card are written once in `components.js` and reused on every page.

Built with HTML, CSS and JavaScript. No build step or libraries.
