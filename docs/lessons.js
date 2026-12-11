/* =====================================================================
   LEARN WITH AK: SETTINGS FILE
   - Topics in the "What would you like to learn today?" dropdown
   - Levels (free: true = everyone, free: false = Premium only)
   - Little pictures (icons) used in lessons

   The "Using AI for technical projects" topic is in ai-lessons.js (all levels).
   The "Digital marketing" topic is in marketing-lessons.js (all levels).
   The other lessons are in one file per level:
     level0.js  Very basic      level3.js  Advanced
     level1.js  Basic           level4.js  Very advanced
     level2.js  Intermediate    level5.js  Professional
   Each level file has instructions at the top.

   After editing on GitHub: Commit changes, wait 1 minute, press Ctrl+F5.
   If a level shows "coming soon" after an edit, that level file has a
   mistake: GitHub > the file > History > restore the last good version.
   ===================================================================== */

window.AK = {parts: []};
AK.add = function (level, maker) { AK.parts[level] = maker; };
AK.topics = [];
// A whole topic kept in its own file (like ai-lessons.js) adds its lessons level by level:
// Calling addTopic again for the same topic and level ADDS more lessons after the ones already there.
AK.addTopic = function (track, level, maker) { AK.topics.push({track: track, level: level, maker: maker}); };

/* ---------- TOPICS ---------- */
AK.tracks = {
  elec: {name: 'Electronics', note: 'Wires, batteries, lights and sensors. Tap things, see what happens.', color: '#e4572e'},
  code: {name: 'AI coding',   note: 'Learn to ask AI for code, then run it and check it.',                  color: '#0f8b8d'},
  ai:   {name: 'Using AI for technical projects', note: 'Prompts, AI tools, websites without code, email automation and more.', color: '#3a5bd9'},
  mkt:  {name: 'Digital marketing', note: 'Get your idea seen online: social media, websites, Google, email, ads and AI tools.', color: '#c2185b'}
  // Add a new topic later like this (then add lessons for it in the level files):
  // cook: {name: 'Cooking', note: 'Everyday recipes, step by step.', color: '#c0392b'}
};

/* ---------- LEVELS (all free for now) ---------- */
AK.levels = [
  {name: 'Very basic',    free: true, about: 'Batteries, bulbs, switches and your first Hello World with AI.'},
  {name: 'Basic',         free: true, about: 'Breadboards, LEDs and resistors. Real Python: variables, decisions and loops. Blink a light with a Pico.'},
  {name: 'Intermediate',  free: true, about: 'Sensors, motors and batteries. Lists and functions. Code that reads sensors, with AI help.'},
  {name: 'Advanced',      free: false, about: 'Soldering, circuit boards, capacitors and fixing faults. Reading errors and testing AI code.'},
  {name: 'Very advanced', free: false, about: 'Wireless, smart homes, relays and data logging. Files, dictionaries and automating boring jobs.'},
  {name: 'Professional',  free: false, about: 'How factories test boards: limits, yield and test scripts. Reviewing AI code like a pro.'}
];

/* ---------- PICTURES (used by name in lessons, e.g. pic:'battery') ---------- */
AK.icons = {
  battery: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="15" width="28" height="18" rx="3"/><path d="M36 21h4v6h-4M14 24h7M17.5 20.5v7M27 24h4"/></g>',
  bulb: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6a12 12 0 0 0-7 21.7c1.8 1.4 3 3.2 3 5.3h8c0-2.1 1.2-3.9 3-5.3A12 12 0 0 0 24 6z"/><path d="M19 38h10M20.5 43h7"/></g>',
  led: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M16 30V17a8 8 0 0 1 16 0v13z"/><path d="M12 30h24M20 30v13M28 30v9M37 9l4-4M39 15h5"/></g>',
  resistor: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 24h8l3-7 5 14 5-14 5 14 5-14 3 7h8"/></g>',
  breadboard: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="9" width="38" height="30" rx="3"/><path d="M5 24h38"/></g><circle cx="11" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="11" cy="19" r="1.4" fill="currentColor" stroke="none"/><circle cx="11" cy="29" r="1.4" fill="currentColor" stroke="none"/><circle cx="11" cy="33" r="1.4" fill="currentColor" stroke="none"/><circle cx="17" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="17" cy="19" r="1.4" fill="currentColor" stroke="none"/><circle cx="17" cy="29" r="1.4" fill="currentColor" stroke="none"/><circle cx="17" cy="33" r="1.4" fill="currentColor" stroke="none"/><circle cx="23" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="23" cy="19" r="1.4" fill="currentColor" stroke="none"/><circle cx="23" cy="29" r="1.4" fill="currentColor" stroke="none"/><circle cx="23" cy="33" r="1.4" fill="currentColor" stroke="none"/><circle cx="29" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="29" cy="19" r="1.4" fill="currentColor" stroke="none"/><circle cx="29" cy="29" r="1.4" fill="currentColor" stroke="none"/><circle cx="29" cy="33" r="1.4" fill="currentColor" stroke="none"/><circle cx="35" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="35" cy="19" r="1.4" fill="currentColor" stroke="none"/><circle cx="35" cy="29" r="1.4" fill="currentColor" stroke="none"/><circle cx="35" cy="33" r="1.4" fill="currentColor" stroke="none"/>',
  chip: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="10" width="20" height="28" rx="2"/><path d="M8 15h6M8 21h6M8 27h6M8 33h6M34 15h6M34 21h6M34 27h6M34 33h6"/></g>',
  wire: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 34c8 0 8-20 18-20s10 20 18 20"/></g><circle cx="6" cy="34" r="3" fill="currentColor" stroke="none"/><circle cx="42" cy="34" r="3" fill="currentColor" stroke="none"/>',
  meter: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="5" width="26" height="38" rx="4"/><rect x="16" y="10" width="16" height="9" rx="1"/><circle cx="24" cy="30" r="6"/><path d="M24 30l3-3"/></g>',
  switch: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 30h10M33 30h10M16 30l15-11"/></g><circle cx="15" cy="30" r="3" fill="currentColor" stroke="none"/><circle cx="33" cy="30" r="3" fill="currentColor" stroke="none"/>',
  fan: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="3"/><path d="M24 21c-2-8 6-12 9-8s-3 7-9 8zM27 25c8-1 11 7 6 9s-7-4-6-9zM21 25c-5 6-13 3-11-2s8-3 11 2z"/></g>',
  sensor: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="26" r="6"/><path d="M14 16a14 14 0 0 1 20 0M9 11a21 21 0 0 1 30 0"/></g>',
  sun: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="8"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M10 38l4-4M34 14l4-4"/></g>',
  moon: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M30 6a18 18 0 1 0 12 26A14 14 0 0 1 30 6z"/></g>',
  thermo: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 28V9a4 4 0 0 1 8 0v19a8 8 0 1 1-8 0z"/><path d="M24 16v16"/></g>',
  plant: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 42V22M24 26c-8 0-12-6-12-12 6 0 12 4 12 12zM24 22c0-8 5-13 13-13 0 8-5 13-13 13zM14 42h20"/></g>',
  drop: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 5s-12 14-12 23a12 12 0 0 0 24 0C36 19 24 5 24 5z"/></g>',
  bell: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 34h24l-3-5V20a9 9 0 0 0-18 0v9zM20 38a4 4 0 0 0 8 0M24 7v4"/></g>',
  house: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22L24 8l18 14M11 19v22h26V19M20 41V29h8v12"/></g>',
  wifi: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18a26 26 0 0 1 36 0M12 25a17 17 0 0 1 24 0M18 32a8 8 0 0 1 12 0"/></g><circle cx="24" cy="38" r="3" fill="currentColor" stroke="none"/>',
  bluetooth: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M15 15l17 17-8 8V8l8 8-17 17"/></g>',
  remote: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="6" width="16" height="36" rx="4"/><circle cx="24" cy="14" r="2.5"/><path d="M20 24h8M20 30h8M20 36h8"/></g>',
  relay: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="20" height="24" rx="2"/><path d="M10 18h12M10 24h12M10 30h12M30 34h12M30 34l10-9"/></g><circle cx="30" cy="34" r="2.5" fill="currentColor" stroke="none"/><circle cx="42" cy="34" r="2.5" fill="currentColor" stroke="none"/>',
  solder: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 42l14-14M20 28l6-6 6 6-6 6zM29 19l11-11M38 6l4 4"/></g>',
  fire: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 43c-8 0-13-5-13-12 0-9 9-12 8-22 7 4 11 9 10 15 2-1 3-3 3-5 4 4 5 8 5 12 0 7-5 12-13 12z"/></g>',
  shield: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 5l16 6v11c0 11-7 18-16 21C15 40 8 33 8 22V11z"/><path d="M17 24l5 5 9-10"/></g>',
  fuse: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="17" width="28" height="14" rx="7"/><path d="M4 24h6M38 24h6M14 24c3-5 6 5 10 0s7 5 10 0"/></g>',
  cap: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 24h16M28 24h16M20 12v24M28 12v24"/></g>',
  plug: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M16 6v10M32 6v10M10 16h28v8a14 14 0 0 1-28 0zM24 38v6"/></g>',
  phone: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 38h6"/></g>',
  car: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 30l4-11c1-3 3-4 6-4h16c3 0 5 1 6 4l4 11v8H6zM6 30h36"/><circle cx="14" cy="38" r="3"/><circle cx="34" cy="38" r="3"/></g>',
  gear: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="6"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M10.6 37.4l4.2-4.2M33.2 14.8l4.2-4.2"/><circle cx="24" cy="24" r="13"/></g>',
  list: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13h22M18 24h22M18 35h22"/></g><circle cx="9" cy="13" r="2.6" fill="currentColor" stroke="none"/><circle cx="9" cy="24" r="2.6" fill="currentColor" stroke="none"/><circle cx="9" cy="35" r="2.6" fill="currentColor" stroke="none"/>',
  box: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16l18-9 18 9v18l-18 9-18-9zM6 16l18 9 18-9M24 25v18"/></g>',
  branch: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 42V24M24 24L10 10M24 24l14-14M10 10h7M10 10v7M38 10h-7M38 10v7"/></g>',
  loop: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M38 20a15 15 0 0 0-27-4M10 28a15 15 0 0 0 27 4"/><path d="M11 8v8h8M37 40v-8h-8"/></g>',
  func: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 10c-5 0-6 4-6 7v4l-4 3 4 3v4c0 3 1 7 6 7M34 10c5 0 6 4 6 7v4l4 3-4 3v4c0 3-1 7-6 7M20 24h8"/></g>',
  file: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5h16l9 9v29H12zM28 5v9h9M18 24h13M18 31h13M18 38h8"/></g>',
  robot: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="14" width="28" height="22" rx="5"/><path d="M24 14V7M17 42h14M6 24v6M42 24v6"/></g><circle cx="18" cy="24" r="2.8" fill="currentColor" stroke="none"/><circle cx="30" cy="24" r="2.8" fill="currentColor" stroke="none"/><circle cx="24" cy="7" r="2.8" fill="currentColor" stroke="none"/>',
  bug: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="24" cy="27" rx="9" ry="12"/><path d="M24 15v24M15 22H7M15 30H7M33 22h8M33 30h8M19 12l-3-5M29 12l3-5"/></g>',
  magnifier: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="12"/><path d="M29 29l13 13"/></g>',
  check: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="19"/><path d="M15 24l6 6 12-13"/></g>',
  warning: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6L3 42h42z"/><path d="M24 18v12"/></g><circle cx="24" cy="36" r="2.6" fill="currentColor" stroke="none"/>',
  clock: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="19"/><path d="M24 12v12l8 5"/></g>',
  chart: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6v36h36M14 34V24M22 34V16M30 34V22M38 34V10"/></g>',
  lock: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="21" width="28" height="21" rx="4"/><path d="M16 21v-6a8 8 0 0 1 16 0v6M24 29v6"/></g>',
  cloud: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 38a9 9 0 0 1-1-18 12 12 0 0 1 23-2 10 10 0 0 1-1 20z"/></g>',
  people: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="15" r="6"/><circle cx="33" cy="17" r="5"/><path d="M5 40c0-8 5-13 12-13s12 5 12 13M29 28c7-1 14 3 14 11"/></g>',
  book: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 12c-5-4-12-4-18-3v29c6-1 13-1 18 3 5-4 12-4 18-3V9c-6-1-13-1-18 3zM24 12v29"/></g>',
  star: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 5l5.8 12 13.2 1.6-9.7 9.2 2.5 13L24 34.6 12.2 40.8l2.5-13L5 18.6 18.2 17z"/></g>',
  factory: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 42V22l10 6v-6l10 6v-6l10 6V8h7v34zM12 35h5M22 35h5M32 35h5"/></g>',
  clipboard: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="8" width="28" height="35" rx="3"/><path d="M18 8V5h12v3M16 20l3 3 6-6M28 20h5M16 32l3 3 6-6M28 32h5"/></g>',
  speaker: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8 18h8l10-9v30l-10-9H8zM32 17a10 10 0 0 1 0 14M37 12a17 17 0 0 1 0 24"/></g>',
  pico: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="36" height="24" rx="3"/><rect x="19" y="18" width="10" height="12" rx="1"/><path d="M2 21h4v6H2"/></g><circle cx="11" cy="16" r="1.4" fill="currentColor" stroke="none"/><circle cx="16" cy="16" r="1.4" fill="currentColor" stroke="none"/><circle cx="32" cy="16" r="1.4" fill="currentColor" stroke="none"/><circle cx="37" cy="16" r="1.4" fill="currentColor" stroke="none"/><circle cx="11" cy="32" r="1.4" fill="currentColor" stroke="none"/><circle cx="16" cy="32" r="1.4" fill="currentColor" stroke="none"/><circle cx="32" cy="32" r="1.4" fill="currentColor" stroke="none"/><circle cx="37" cy="32" r="1.4" fill="currentColor" stroke="none"/>',
  key: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="24" r="8"/><path d="M23 24h20M37 24v7M43 24v5"/></g>',
  motion: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="27" cy="8" r="4"/><path d="M22 18l-6 9 7 4-3 11M22 18l9 1 3 8M16 27l-8 2M23 31l9 7"/></g>',
  tv: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="9" width="38" height="25" rx="3"/><path d="M17 42h14M24 34v8"/></g>',
  cart: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h6l5 24h22l5-17H12"/><circle cx="18" cy="39" r="3"/><circle cx="34" cy="39" r="3"/></g>',
  heart: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-2 9 9 0 0 1 18 2c0 13-18 24-18 24z"/></g>',
  game: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 15h20a9 9 0 0 1 9 9v4a7 7 0 0 1-13 4h-12a7 7 0 0 1-13-4v-4a9 9 0 0 1 9-9zM14 21v8M10 25h8"/></g><circle cx="31" cy="23" r="2.4" fill="currentColor" stroke="none"/><circle cx="36" cy="27" r="2.4" fill="currentColor" stroke="none"/>',
  mail: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="38" height="26" rx="3"/><path d="M6 13l18 14 18-14"/></g>',
  save: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h26l6 6v30H8zM15 6v11h16V6M15 42V28h18v14"/></g>',
  chat: '<g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9h32v22H20l-9 8v-8H8z"/><path d="M15 18h18M15 24h12"/></g>'
};

/* ---------- joins everything together (no need to edit) ---------- */
window.SPARK_LESSONS = function (K) {
  const lessons = AK.levels.map(function (lv, i) {
    if (!AK.parts[i]) return {};
    try { return AK.parts[i](K) || {}; }
    catch (e) { console.error('Mistake in level' + i + '.js:', e); return {}; }
  });
  AK.topics.forEach(function (t) {
    try { lessons[t.level] = lessons[t.level] || {}; lessons[t.level][t.track] = (lessons[t.level][t.track] || []).concat(t.maker(K) || []); }
    catch (e) { console.error('Mistake in the ' + t.track + ' lessons, level ' + t.level + ':', e); }
  });
  return {tracks: AK.tracks, levels: AK.levels, lessons: lessons};
};
