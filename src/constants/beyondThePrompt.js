export const BTP_FALLBACK_IMAGES = [
  {
    id: "btp-1",
    thumbUrl: "/events/btp-1.jpg",
    fullUrl: "/events/btp-1.jpg",
    width: 1600,
    height: 1000,
    alt: "Beyond the Prompt hackathon arena",
  },
  {
    id: "btp-2",
    thumbUrl: "/events/btp-2.jpg",
    fullUrl: "/events/btp-2.jpg",
    width: 1600,
    height: 1000,
    alt: "Participants collaborating during Beyond the Prompt",
  },
  {
    id: "btp-3",
    thumbUrl: "/events/btp-3.jpg",
    fullUrl: "/events/btp-3.jpg",
    width: 1600,
    height: 1000,
    alt: "Teams building prototypes at VIT Bhopal",
  },
];

export const BTP_TELEMETRY = [
  { value: "105", label: "Day 1 Learners", sub: "13+ degree programmes" },
  { value: "82", label: "Hackathon Builders", sub: "100% offline sprint" },
  { value: "37", label: "Competing Teams", sub: "Solo, pairs & quads" },
  { value: "137", label: "US Corridors", sub: "65 NYC · 72 Dallas–FW" },
  { value: "10", label: "Finalists", sub: "Forwarded to EVAM Labs" },
  { value: "Top 3", label: "Winning Teams", sub: "EVAM internship track" },
];

export const BTP_DATASET_LENSES = [
  {
    id: "people",
    code: "01 / PEOPLE",
    title: "55 Audience Segments",
    question: "Who is this place relevant to?",
    detail:
      "Relevance signals across 55 distinct audience cohorts — from morning commuters and families to hospital workers, students, and study groups.",
    tags: ["Morning Commuters", "Families", "Hospital Workers", "Students"],
  },
  {
    id: "activity",
    code: "02 / ACTIVITY",
    title: "Daypart Rhythm",
    question: "When is this corridor most active?",
    detail:
      "Relative activity signatures across morning, midday, evening, late night, and weekend windows so builders can spot temporal patterns.",
    tags: ["Morning", "Midday", "Evening", "Late Night", "Weekend"],
  },
  {
    id: "places",
    code: "03 / PLACES & ANCHORS",
    title: "Urban Footprint",
    question: "What already exists around it?",
    detail:
      "Real place categories and major activity magnets including cafés, grocery stores, hospitals, campuses, transit hubs, and cultural venues.",
    tags: ["Cafés & Retail", "Transit Hubs", "Hospitals", "Campuses"],
  },
  {
    id: "business",
    code: "04 / BUSINESS FIT",
    title: "Format & Whitespace",
    question: "What kind of business fits here?",
    detail:
      "Suitability signals for different business archetypes alongside whitespace indicators highlighting potential unserved demand.",
    tags: ["Format Fit", "Whitespace Signals", "Corridor Context"],
  },
];

export const BTP_BLUEPRINTS = [
  {
    id: "opportunity",
    num: "01",
    title: "Corridor Opportunity Finder",
    level: "Data + Filtering",
    question: "Where might a business opportunity be worth investigating?",
    summary:
      "Combines business-fit scores, whitespace signals, and existing place density to rank promising corridors with clear supporting evidence.",
  },
  {
    id: "dna",
    num: "02",
    title: "Corridor DNA",
    level: "Data + Visualization",
    question: "What should I know about this corridor at a glance?",
    summary:
      "Distills character, top audiences, daypart activity bars, nearby anchors, and format fit into a scannable one-minute corridor profile.",
  },
  {
    id: "persona",
    num: "03",
    title: "Persona → Place Recommender",
    level: "Audience-First Ranking",
    question: "Where should I look if I want to reach a specific audience?",
    summary:
      "Starts with a target persona (e.g. morning commuters or families) and works backwards to rank corridors with timing and context.",
  },
  {
    id: "ask",
    num: "04",
    title: "Ask the Corridor Data",
    level: "LLM + MCP Tools",
    question: "Can a user ask plain-English questions and get evidence-backed answers?",
    summary:
      "Uses Model Context Protocol (MCP) tools so an AI model fetches real corridor records, compares signals, and explains the reasoning.",
  },
];

export const BTP_SCHEDULE = {
  day1: {
    label: "Day 01 · 10 Sep 2026",
    title: "Learn & Build — MCP Workshop",
    mode: "Hybrid · 2:50 PM – 4:20 PM · 105 Participants",
    description:
      "Framed around one central question: “How do you make an LLM talk to your data?” A speaker session paired with a hands-on Model Context Protocol (MCP) workshop prepared students across 2024–2026 batches for Day 2.",
    steps: [
      {
        time: "2:50 PM",
        title: "Opening & Industry Context",
        detail: "Why stopping at prompt engineering isn't enough — connecting language models to live tools and structured data.",
      },
      {
        time: "3:20 PM",
        title: "Hands-On MCP Workshop",
        detail: "Building structured bridges between an LLM and external datasets using Model Context Protocol primitives.",
      },
      {
        time: "4:05 PM",
        title: "Hackathon Briefing",
        detail: "Orientation on team formation, submission expectations, and how open-ended data problem solving works.",
      },
    ],
  },
  day2: {
    label: "Day 02 · 12 Sep 2026",
    title: "Build & Hack — Agentic AI Sprint",
    mode: "Offline at VIT Bhopal · 10:00 AM – 4:00 PM · 82 Builders (37 Teams)",
    description:
      "No pre-assigned problem statements. At 10:00 AM every team received the exact same Starter Kit — 137 NYC & Dallas–Fort Worth commercial corridors — and had to discover a real problem and ship a working solution.",
    steps: [
      {
        time: "10:00 AM",
        title: "Starter Kit & Challenge Release",
        detail: "Teams received the corridor dataset ZIP, Corridors Data Primer, and 4 open-ended inspiration blueprints.",
      },
      {
        time: "10:00 – 12:30 PM",
        title: "Ideation & Build Sprint",
        detail: "Teams explored corridors, framed their core question, and built prototypes with live mentor support.",
      },
      {
        time: "2:30 – 2:45 PM",
        title: "Submission Window",
        detail: "Every team submitted a working GitHub repository (with README) and a presentation deck (10 slides max).",
      },
      {
        time: "2:45 – 4:00 PM",
        title: "Live Demos & Judging",
        detail: "Two independent judges evaluated pitches on usefulness and data evidence, shortlisting 10 finalists for EVAM Labs.",
      },
    ],
  },
};

export const BTP_RUBRIC = [
  { label: "Problem Understanding & Relevance", marks: 15 },
  { label: "Use of Data & Insights", marks: 20 },
  { label: "Solution Quality & Usefulness", marks: 20 },
  { label: "Technical Implementation", marks: 20 },
  { label: "Innovation / Creativity", marks: 10 },
  { label: "Presentation & Demo", marks: 15 },
];

export const BTP_WINNERS = [
  {
    place: "1st Place",
    medal: "🥇",
    team: "Tech Unit",
    note: "Loved the future-looking problem statement!",
  },
  {
    place: "2nd Place",
    medal: "🥈",
    team: "Pairdox",
    note: "Great UI and impactful project!",
  },
  {
    place: "3rd Place",
    medal: "🥉",
    team: "LLMFAO",
    note: "Most sound design choice with the LLM guardrails!",
  },
];

export const BTP_CORRIDOR_DEMOS = [
  {
    id: "midtown",
    name: "Midtown Transit Stretch",
    metro: "New York City · Sample Archetype",
    summary: "High-density commuter corridor anchored by rail transit and office towers.",
    audiences: [
      { name: "Morning Commuters", score: 94 },
      { name: "Office Routines", score: 88 },
      { name: "Weekend Visitors", score: 52 },
    ],
    activity: [
      { period: "Morning", val: 92 },
      { period: "Midday", val: 84 },
      { period: "Evening", val: 70 },
      { period: "Late Night", val: 28 },
      { period: "Weekend", val: 45 },
    ],
    places: ["Transit Hub", "Specialty Coffee", "Quick-Serve", "Pharmacies"],
    fit: ["Grab-and-Go Café — Strong", "Co-working Lounge — Moderate"],
  },
  {
    id: "bishop-arts",
    name: "Evening Arts District",
    metro: "Dallas–Fort Worth · Sample Archetype",
    summary: "Walkable neighborhood corridor peaking in evening dining and weekend footfall.",
    audiences: [
      { name: "Weekend Visitors", score: 91 },
      { name: "Family Households", score: 76 },
      { name: "Morning Commuters", score: 34 },
    ],
    activity: [
      { period: "Morning", val: 32 },
      { period: "Midday", val: 58 },
      { period: "Evening", val: 95 },
      { period: "Late Night", val: 78 },
      { period: "Weekend", val: 96 },
    ],
    places: ["Independent Dining", "Cultural Venues", "Boutique Retail"],
    fit: ["Dessert & Late Café — Strong", "Commuter Kiosk — Weak"],
  },
  {
    id: "medical",
    name: "Hospital & Campus Zone",
    metro: "Dallas–Fort Worth · Sample Archetype",
    summary: "24-hour institutional anchor driving steady shift-change and student demand.",
    audiences: [
      { name: "Hospital Workers", score: 96 },
      { name: "Study Groups", score: 79 },
      { name: "Shift Staff", score: 85 },
    ],
    activity: [
      { period: "Morning", val: 78 },
      { period: "Midday", val: 86 },
      { period: "Evening", val: 74 },
      { period: "Late Night", val: 68 },
      { period: "Weekend", val: 62 },
    ],
    places: ["Medical Center", "24h Grocery", "University Annex"],
    fit: ["24h Healthy Kitchen — Strong", "Night Study Café — Strong"],
  },
];
