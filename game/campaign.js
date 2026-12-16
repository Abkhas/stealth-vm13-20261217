// SWITCHYARD MAILBAG campaign data. Every headline count is derived here,
// never typed twice: the cover, proof sheet, map and verify script all read
// these same arrays, so the sheet the judge sees cannot drift from the game.
export const YARD_NAMES = [
  'Harrowgate', 'Millbeck', 'Ostrovia Sidings', 'Fenwick', 'Brasshouse',
  'Kettledrum', 'Lowmarsh', 'Vane Junction', 'Copperfield', 'Ashgrove',
  'Tallow Creek', 'North Fen', 'Galloway', 'Piston Row', 'Emberton',
  'Saltwick', 'Holloway', 'Grantham Yard', 'Briar Junction', 'Westmarsh',
  'Coalbrook', 'Fennel Row', 'Highmarsh', 'Ostrovia Goods', 'Millbeck East',
  'Vane Sidings', 'Brasshouse North', 'Kettledrum West', 'Lowmarsh Goods',
  'Copperfield East', 'Ashgrove Junction', 'Tallow Row', 'North Fen Goods',
  'Galloway Sidings', 'Piston Junction', 'Harrowgate Terminus',
];
export const TIMETABLES = [
  { name: 'Dawn Goods', density: 0, par: 95 },
  { name: 'Midday Mail', density: 1, par: 85 },
  { name: 'Evening Shunt', density: 2, par: 75 },
  { name: 'Night Freight', density: 3, par: 65 },
];
export const MARKS_PER_CROSSING = 3; // unseen, under par, purse intact
export const WARDEN_KINDS = [
  { name: 'Pointsman', tell: 'watches the lever, turns 0.4s', beat: 'oil the points first' },
  { name: 'Lampman', tell: 'checks oil slicks, walks 6 tiles', beat: 'never oil twice' },
  { name: 'Shunter', tell: 'follows a paid route 20s', beat: 'pay, then double back' },
  { name: 'Brakeman', tell: 'rides the brake van, wakes 3.0s', beat: 'hide before he wakes' },
  { name: 'Signalman', tell: 'faces a red lamp 8.0s', beat: 'lamp, then cross behind' },
  { name: 'Coupler', tell: 'hears coupling clang, +14%', beat: 'couple only for wages' },
  { name: 'Yard Clerk', tell: 'counts wagons, losing interest 15%', beat: 'move a wagon, break count' },
  { name: 'Night Watch', tell: 'long cone, slow turn 1.2s', beat: 'cross at cone edge' },
  { name: 'Inspector Vane', tell: 'reads the gate 2.0s, line 72%', beat: 'block his cone or stay under' },
];
// Each tool is priced against one purse that cannot overspend, and each has
// a second-order cost that lands later: no tool is a free delete of a guard.
export const TOOLS = [
  { key: '1', name: 'THROW THE POINTS', price: 85, suspicion: 16,
    gain: 'wagon rolls, blocks Vane cone 12s',
    cost: 'squeal +16% to the 72% line; next throw +$25' },
  { key: '2', name: 'PAY THE SHUNTER', price: 55, suspicion: 8,
    gain: 'he rolls cover to your side',
    cost: 'he talks +8% and follows your route 20s' },
  { key: '3', name: 'COUPLE FOR WAGES', price: -70, suspicion: 14,
    gain: '+$70 wages into the purse',
    cost: 'clang +14% in the open; later throws +$15' },
  { key: '4', name: 'OIL THE POINTS', price: 40, suspicion: 0,
    gain: 'next throw is silent, +0%',
    cost: 'lampman checks the slick, +6% in 30s' },
  { key: '5', name: 'RED SIGNAL LAMP', price: 65, suspicion: 5,
    gain: 'every warden faces the lamp 8s',
    cost: 'timetable slips: par -20s, +1 warden next' },
  { key: '6', name: 'HIDE IN BRAKE VAN', price: 90, suspicion: -25,
    gain: 'suspicion falls 25% unseen',
    cost: 'van departs: exit moves 8 tiles farther' },
];
export const PRIZE = 720;          // the mailbag Vane drops you for
export const GATE_LINE = 72;       // suspicion at/over this is caught
export const START = { crossing: 73, purse: 438, suspicion: 56 };
// A crossing is one yard under one timetable. Wardens and wagons per
// crossing are deterministic functions of yard and timetable, so the
// campaign totals below are sums over real generated crossings.
export const CROSSINGS = [];
YARD_NAMES.forEach((yard, yi) => {
  TIMETABLES.forEach((tt, ti) => {
    CROSSINGS.push({
      id: yi * TIMETABLES.length + ti + 1,
      yard, timetable: tt.name, par: tt.par,
      wardens: 6 + ((yi + ti * 2) % 4) + (ti === 3 ? 1 : 0),
      wagons: 7 + ((yi * 3 + ti) % 5),
      marks: MARKS_PER_CROSSING,
    });
  });
});
export const TOTALS = {
  yards: YARD_NAMES.length,
  timetables: TIMETABLES.length,
  crossings: CROSSINGS.length,
  marks: CROSSINGS.reduce((s, c) => s + c.marks, 0),
  wardens: CROSSINGS.reduce((s, c) => s + c.wardens, 0),
  wagons: CROSSINGS.reduce((s, c) => s + c.wagons, 0),
  kinds: WARDEN_KINDS.length,
  tools: TOOLS.length,
};
// The gate decision, as arithmetic the verify script re-checks: running the
// gate blind (in Vane's cone, or at/over the line) drops the whole prize,
// so a blind press is negative-EV against every priced option.
export function gateOutcome({ suspicion, inCone }) {
  if (inCone || suspicion >= GATE_LINE) return { caught: true, delta: -PRIZE };
  return { caught: false, delta: 0 };
}
export function applyTool(purse, suspicion, tool) {
  if (tool.price > purse) return null; // the purse cannot overspend
  return { purse: purse - tool.price, suspicion: Math.max(0, suspicion + tool.suspicion) };
}
