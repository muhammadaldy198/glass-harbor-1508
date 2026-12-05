// catalog.js — the Shattered Belt: every world, site, contract and refit in Glass Harbor.
export const WORLDS = [
  { id:'vess', name:'Vess', kind:'Harbor world', x:210, y:470, r:44, hue:'#3fa7c9', ring:false, fuel:9, note:'Glass Harbor docks' },
  { id:'orra', name:'Orra', kind:'Ocean world', x:430, y:300, r:56, hue:'#2e7fd9', ring:false, fuel:14, note:'tide-locked seas' },
  { id:'keth', name:'Keth', kind:'Ember world', x:640, y:520, r:40, hue:'#d96a3a', ring:false, fuel:18, note:'ash volcanoes' },
  { id:'sibil', name:'Sibil', kind:'Ringed giant', x:790, y:250, r:66, hue:'#c9a45c', ring:true, fuel:22, note:'ice-ring shepherds' },
  { id:'noor', name:'Noor', kind:'Garden world', x:960, y:470, r:50, hue:'#4fae6d', ring:false, fuel:26, note:'singing forests' },
  { id:'pale', name:'Pale Meridian', kind:'Ice world', x:1080, y:210, r:42, hue:'#bfe3f2', ring:true, fuel:30, note:'frozen lighthouse' },
  { id:'thren', name:'Thren', kind:'Ruined world', x:560, y:130, r:36, hue:'#8d7fc9', ring:false, fuel:16, note:'silent arcologies' },
  { id:'yara', name:'Yara', kind:'Desert world', x:330, y:120, r:34, hue:'#d9b36a', ring:false, fuel:12, note:'glass dunes' },
  { id:'ost', name:'Ost Crown', kind:'Lighthouse world', x:1160, y:560, r:38, hue:'#e8d9a0', ring:true, fuel:34, note:'the ninth light' },
];
export const SITES = [
  { name:'Derelict Choir', x:520, y:420, kind:'derelict', reward:'+18 Data' },
  { name:'Comet Orchard', x:700, y:360, kind:'comet', reward:'+12 Fuel' },
  { name:'Storm Anvil', x:880, y:330, kind:'storm', reward:'+9 Alloy' },
  { name:'Pilgrim Buoy', x:300, y:250, kind:'buoy', reward:'route revealed' },
  { name:'Mirror Reef', x:1020, y:360, kind:'reef', reward:'+22 Data' },
  { name:'Widow Signal', x:430, y:568, kind:'signal', reward:'contract opened' },
];
export const CONTRACTS = [
  { name:'Wake the Orra light', pay:'40 Data', state:'done' },
  { name:'Chart the Mirror Reef', pay:'55 Data', state:'open' },
  { name:'Tow the Derelict Choir home', pay:'80 Data', state:'open' },
  { name:'Bring the Star-Chart to Ost Crown', pay:'the ending', state:'locked' },
];
export const REFITS = [
  { name:'Ion Keel', effect:'thrust +30%, drift steadier', cost:'30 Data' },
  { name:'Wide Scanner', effect:'scan radius 260 → 380', cost:'25 Data' },
  { name:'Plated Hull', effect:'storm damage halved', cost:'35 Alloy' },
  { name:'Long Tanks', effect:'fuel 120 → 170', cost:'40 Data' },
  { name:'Rover Winch', effect:'surface sites +1 find', cost:'20 Alloy' },
  { name:'Choir Radio', effect:'signals answer from afar', cost:'45 Data' },
];
export const FINDS = [
  'Day 12 — Orra: first lighthouse lit, seas turned gold.',
  'Day 18 — Derelict Choir: a hymn in the hull, +18 Data.',
  'Day 24 — Comet Orchard: ice fruit, +12 Fuel.',
  'Day 31 — Sibil rings: shepherd moons charted.',
  'Day 37 — Noor: forest answered the scanner in chords.',
];
export const SURFACE_FINDS = [
  'Crystal orchard — 14 Alloy gathered',
  'Ruined observatory — star-chart fragment',
  'Warm spring under ice — crew morale +1',
  'Fossil leviathan ribcage — +20 Data',
];
