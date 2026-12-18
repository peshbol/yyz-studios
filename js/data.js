// Sample content for the prototype.
// Dates are set as "days from today", so the schedule always looks current.

export const CREWS = {
  yyz: {
    id: "yyz",
    name: "YYZ Dance Company",
    members: 34,
    initials: ["JD", "ML", "SP", "KA"],
    blurb: "Hip-hop and choreography crew based in Toronto.",
  },
  northside: {
    id: "northside",
    name: "Northside Collective",
    members: 12,
    initials: ["AR", "TB", "NK", "LW"],
    blurb: "Contemporary and jazz crew that rehearses on weekends.",
  },
};

// type sets the colour (class = blue, crew = pink, event = green).
// kind sets the icon and the Activities count on Home.
export const SEED_EVENTS = [
  { id: "s1", day: 0, start: "16:00", end: "17:00", title: "Int/adv Choreography", type: "class", kind: "class", place: "The Dance Studio · Studio 2" },
  { id: "s2", day: 0, start: "17:00", end: "18:00", title: "Int/adv Choreography", type: "class", kind: "class", place: "The Dance Studio · Studio 2" },
  { id: "s3", day: 0, start: "19:00", end: "20:30", title: "YYZ Rehearsal", type: "crew", kind: "crew", place: "Cre8 · Studio 1", crewId: "yyz" },
  { id: "s4", day: 1, start: "17:00", end: "18:00", title: "Int/adv Hip-hop", type: "class", kind: "class", place: "The Dance Studio · Studio 2" },
  { id: "s5", day: 1, start: "19:00", end: "20:30", title: "YYZ Rehearsal", type: "crew", kind: "crew", place: "The Dance Studio · Studio 2", crewId: "yyz" },
  { id: "s6", day: 2, start: "18:00", end: "20:00", title: "Northside Practice", type: "crew", kind: "crew", place: "Cre8 · Studio 2", crewId: "northside" },
  { id: "s7", day: 3, start: "18:00", end: "19:30", title: "Heels Workshop", type: "class", kind: "workshop", place: "Cre8 · Studio 3" },
  { id: "s8", day: 3, start: "19:00", end: "20:30", title: "YYZ Rehearsal", type: "crew", kind: "crew", place: "Cre8 · Studio 1", crewId: "yyz" },
  { id: "s9", day: 5, start: "15:00", end: "17:00", title: "Tech Rehearsal", type: "event", kind: "performance", place: "MOD Club", crewId: "yyz" },
  { id: "s10", day: 5, start: "20:00", end: "24:00", title: "Performance", type: "event", kind: "performance", place: "MOD Club", crewId: "yyz" },
  { id: "s11", day: 6, start: "11:00", end: "13:00", title: "Northside Showcase Prep", type: "crew", kind: "crew", place: "The Dance Studio · Studio 1", crewId: "northside" },
  { id: "s12", day: 9, start: "17:00", end: "18:00", title: "Int/adv Choreography", type: "class", kind: "class", place: "The Dance Studio · Studio 2" },
  { id: "s13", day: 12, start: "09:00", end: "17:00", title: "Competition", type: "event", kind: "competition", place: "Metro Convention Centre", crewId: "yyz" },
  { id: "s14", day: 13, start: "09:00", end: "17:00", title: "Competition", type: "event", kind: "competition", place: "Metro Convention Centre", crewId: "yyz" },
];

export const STYLES = [
  { id: "ballet", name: "Ballet", icon: "star" },
  { id: "hiphop", name: "Hip Hop", icon: "music" },
  { id: "contemporary", name: "Contemporary", icon: "spark" },
  { id: "jazz", name: "Jazz", icon: "notes" },
  { id: "breakdance", name: "Breakdance", icon: "star" },
  { id: "tap", name: "Tap", icon: "dot" },
];

// Things a dancer can find on the Discover page.
// action "signup" adds the class to the schedule; "tickets" opens a ticket form.
export const LISTINGS = [
  { id: "ballet-basics", group: "classes", style: "ballet", title: "Ballet Basics", day: 2, start: "18:00", end: "19:00", place: "The Dance Studio · Studio 1", price: "$22 drop-in", action: "signup",
    description: "A calm, beginner-friendly class that builds posture, balance and clean lines. Good for dancers from any style who want stronger technique." },
  { id: "hiphop-foundations", group: "classes", style: "hiphop", title: "Hip Hop Foundations", day: 4, start: "19:00", end: "20:00", place: "Cre8 · Studio 2", price: "$20 drop-in", action: "signup",
    description: "Grooves, bounces and rocks to build a strong base. Each class ends with a short combo you can film and practise at home." },
  { id: "contemporary-flow", group: "classes", style: "contemporary", title: "Contemporary Flow", day: 6, start: "17:30", end: "18:30", place: "The Dance Studio · Studio 2", price: "$22 drop-in", action: "signup",
    description: "Floor work, release and flowing movement. Bring socks or dance in bare feet." },
  { id: "jazz-funk", group: "classes", style: "jazz", title: "Jazz Funk", day: 7, start: "18:00", end: "19:00", place: "Cre8 · Studio 1", price: "$20 drop-in", action: "signup",
    description: "Sharp, musical choreography that mixes jazz technique with hip-hop attitude." },
  { id: "breaking-101", group: "classes", style: "breakdance", title: "Breaking 101", day: 8, start: "16:00", end: "17:00", place: "MOD Club Studio", price: "$18 drop-in", action: "signup",
    description: "Toprock, footwork and your first freezes. Knee pads are a good idea." },
  { id: "tap-rhythms", group: "classes", style: "tap", title: "Tap Rhythms", day: 10, start: "18:00", end: "19:00", place: "The Dance Studio · Studio 3", price: "$22 drop-in", action: "signup",
    description: "Learn the core steps and how to play with rhythm. Tap shoes are available to borrow." },
  { id: "heels-foundations", group: "workshops", style: "contemporary", title: "Heels Foundations", day: 4, start: "20:30", end: "21:30", place: "Online · Live video", price: "$15", action: "signup", online: true,
    description: "A live online workshop on walking, posing and moving safely in heels. Join from home with a phone or laptop." },
  { id: "choreo-lab", group: "workshops", style: "hiphop", title: "Choreography Lab", day: 11, start: "13:00", end: "16:00", place: "Cre8 · Studio 1", price: "$45", action: "signup",
    description: "A three-hour workshop on building your own piece: picking music, counting phrases and giving feedback in a group." },
  { id: "winter-showcase", group: "competitions", style: "hiphop", title: "YYZ Dance Winter Showcase", day: 11, start: "19:00", end: "22:00", place: "Meridian Hall", price: "$30 per ticket", action: "tickets",
    description: "An evening of performances from Toronto crews, including YYZ Dance Company. All ages welcome." },
  { id: "street-battle", group: "competitions", style: "breakdance", title: "Toronto Street Dance Battle", day: 20, start: "12:00", end: "18:00", place: "Metro Convention Centre", price: "$25 per ticket", action: "tickets",
    description: "One-on-one and crew battles across hip hop, breaking and popping. Come to watch or cheer on your crew." },
];

export const GROUP_LABELS = {
  classes: "Class",
  workshops: "Workshop",
  competitions: "Event",
};
