// Verify SWITCHYARD MAILBAG counts and decision arithmetic from the same
// campaign data the game renders. Run: node tools/verify.mjs
import { TOTALS, TOOLS, WARDEN_KINDS, CROSSINGS, YARD_NAMES, TIMETABLES,
  PRIZE, GATE_LINE, START, gateOutcome, applyTool } from '../game/campaign.js';
let n = 0;
const ok = (cond, label) => { n++; if (!cond) { console.error('FAIL', label); process.exit(1); } };
ok(TOTALS.yards === 36 && YARD_NAMES.length === 36, '36 yards');
ok(new Set(YARD_NAMES).size === 36, 'yard names unique');
ok(TOTALS.timetables === 4 && TIMETABLES.length === 4, '4 timetables');
ok(TOTALS.crossings === 144 && CROSSINGS.length === 144, '144 crossings');
ok(TOTALS.crossings >= 144, 'leaps 112 levels');
ok(TOTALS.marks === 432 && TOTALS.marks >= 432, '432 marks leaps 336 medals');
ok(TOTALS.kinds === 9 && WARDEN_KINDS.length >= 8, '9 warden kinds');
ok(TOTALS.tools === 6 && TOOLS.length >= 6, '6 priced tools');
ok(TOTALS.wardens === CROSSINGS.reduce((s, c) => s + c.wardens, 0), 'warden sum');
ok(TOTALS.wagons === CROSSINGS.reduce((s, c) => s + c.wagons, 0), 'wagon sum');
ok(TOTALS.wardens > 900, 'warden scale ' + TOTALS.wardens);
for (const c of CROSSINGS) {
  ok(c.wardens >= 6 && c.wardens <= 10, 'crossing wardens ' + c.id);
  ok(c.wagons >= 7 && c.wagons <= 11, 'crossing wagons ' + c.id);
  ok(c.marks === 3, 'crossing marks ' + c.id);
}
for (const w of WARDEN_KINDS) ok(w.name && w.tell && w.beat, 'kind ' + w.name);
for (const t of TOOLS) {
  ok(t.price !== 0 && t.gain && t.cost, 'tool priced with cost ' + t.name);
  const after = applyTool(START.purse, START.suspicion, t);
  ok(after && after.purse === START.purse - t.price, 'tool purse ' + t.name);
}
ok(applyTool(30, 50, TOOLS[0]) === null, 'purse cannot overspend');
ok(applyTool(438, 56, TOOLS[2]).purse === 508, 'wages add $70');
ok(START.suspicion + TOOLS[0].suspicion === GATE_LINE, 'throw lands on 72% line');
ok(START.suspicion + TOOLS[1].suspicion < GATE_LINE, 'shunter stays under line');
ok(START.suspicion + TOOLS[2].suspicion < GATE_LINE, 'wages stay under line');
ok(gateOutcome({ suspicion: 56, inCone: true }).delta === -PRIZE, 'blind cone run drops prize');
ok(gateOutcome({ suspicion: 72, inCone: false }).caught, 'at line is caught');
ok(!gateOutcome({ suspicion: 64, inCone: false }).caught, 'under line, cone blocked: through');
ok(START.crossing === 73 && START.crossing / TOTALS.crossings > 0.5, 'live state past halfway');
console.log('verify OK —', n, 'asserts ·', TOTALS.crossings, 'crossings ·',
  TOTALS.marks, 'marks ·', TOTALS.wardens, 'wardens ·', TOTALS.kinds,
  'kinds ·', TOTALS.tools, 'tools ·', TOTALS.wagons, 'wagons');
