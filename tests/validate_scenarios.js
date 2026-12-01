/* Automated scenario & asset validation for NIGHT SCHOOL */
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
global.window = {};
require(path.join(root, 'js/scenarios.js'));

const D = window.GAME_DATA;
assert(D, 'GAME_DATA must be defined');
assert.strictEqual(D.days.length, 7, 'Must have exactly 7 days');

let totalVisitors = 0;
const loreIds = new Set(D.lore.map(l => l.id));
assert(D.lore.length >= 30, `Must have >= 30 lore entries, got ${D.lore.length}`);
assert(D.endings.length >= 6, `Must have >= 6 endings, got ${D.endings.length}`);

D.days.forEach((day, idx) => {
  assert.strictEqual(day.id, idx + 1, `Day ${idx + 1} id mismatch`);
  assert(Array.isArray(day.visitors) && day.visitors.length >= 5, `Day ${day.id} must have visitors`);
  day.visitors.forEach(v => {
    totalVisitors++;
    assert(v.id && v.name && v.studentId && v.permit, `Visitor ${v.id} missing required fields`);
    assert(v.verdict === 'pass' || v.verdict === 'deny', `Visitor ${v.id} invalid verdict`);
    if (v.lore) assert(loreIds.has(v.lore), `Visitor ${v.id} references unknown lore ${v.lore}`);
  });
  (day.cctvAnomalies || []).forEach(a => {
    if (a.lore) assert(loreIds.has(a.lore), `CCTV anomaly ${a.id} references unknown lore ${a.lore}`);
  });
  (day.phoneEvents || []).forEach(p => {
    if (p.lore) assert(loreIds.has(p.lore), `Phone ${p.id} references unknown lore ${p.lore}`);
  });
  (day.paEvents || []).forEach(p => {
    if (p.lore) assert(loreIds.has(p.lore), `PA ${p.id} references unknown lore ${p.lore}`);
  });
});

assert(totalVisitors >= 40, `Must have >= 40 visitors, got ${totalVisitors}`);

// Verify image manifest files exist
Object.entries(D.images).forEach(([key, relPath]) => {
  const full = path.join(root, 'assets/img', relPath);
  assert(fs.existsSync(full), `Missing image asset for ${key}: ${full}`);
});

// Verify CCTV image files exist
const cctvCode = fs.readFileSync(path.join(root, 'js/cctv.js'), 'utf8');
const matches = [...cctvCode.matchAll(/img:\s*'([^']+)'/g)];
matches.forEach(m => {
  const full = path.join(root, m[1]);
  assert(fs.existsSync(full), `Missing CCTV image: ${full}`);
});

console.log(`PASS: ${D.days.length} days, ${totalVisitors} visitors, ${D.lore.length} lore entries, ${D.endings.length} endings, all assets verified.`);
