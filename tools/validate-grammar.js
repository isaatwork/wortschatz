// Checks every Satzbau lesson: node tools/validate-grammar.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {}, console };
ctx.GL = ctx.window.GL = [];
vm.createContext(ctx);
const files = fs.readdirSync(path.join(root, 'grammar')).filter(f => f.endsWith('.js')).sort();
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, 'grammar', f), 'utf8'), ctx, { filename: f });
const ROLES = 'S V VE VF A D G P T K M L N C J Q R X'.split(' ');
const parse = s => s.split(' / ').map(b => { const m = b.trim().match(/^(.*?)(?:=(.*?))?:([A-Z]{1,2})$/); return m ? { t: m[1].trim(), g: m[2], r: m[3] } : null; });
const norm = s => s.toLowerCase().replace(/^,\s*/, '').replace(/^\^/, '').trim();
let problems = 0, nEx = 0; const ids = new Set(), nums = new Set();
const bad = (where, msg) => { problems++; console.log(`✗ ${where}: ${msg}`); };
function checkSentence(where, s) {
  if (typeof s !== 'string') return bad(where, 'sentence missing');
  const bl = parse(s);
  if (bl.some(b => !b)) return bad(where, `unparseable block in "${s}"`);
  bl.forEach(b => { if (!ROLES.includes(b.r)) bad(where, `unknown role ${b.r} in "${s}"`); if (!b.g) bad(where, `block "${b.t}" has no gloss`); });
  const vs = bl.filter(b => b.r === 'V').length; const joins = bl.filter(b => b.r === 'C' || /^,/.test(b.t)).length; if (vs > 1 + joins) bad(where, `more than one V in "${s}"`);
  if (bl.some(b => b.r === 'J') && !bl.some(b => b.r === 'VF')) bad(where, `J without VF in "${s}"`);
  return bl;
}
for (const l of ctx.GL) {
  const L = `L${l.n} ${l.id}`;
  if (ids.has(l.id)) bad(L, 'duplicate id'); ids.add(l.id);
  if (nums.has(l.n)) bad(L, 'duplicate number'); nums.add(l.n);
  for (const k of ['title', 'sub', 'rules', 'lvl']) if (!l[k]) bad(L, `missing ${k}`);
  (l.teach || []).forEach((p, i) => {
    const W = `${L} teach ${i + 1}`;
    if (p.s) checkSentence(W, p.s);
    (p.more || []).forEach(x => checkSentence(W, x.s));
    (p.ladder || []).forEach(x => checkSentence(W, x.s));
  });
  (l.ex || []).forEach((e, i) => {
    nEx++; const W = `${L} ex ${i + 1}`;
    if (e.t === 'build' || e.t === 'fix') {
      const bl = checkSentence(W, e.s); if (!bl) return;
      const key = bl.map(b => norm(b.t)).sort().join('|');
      (e.alt || []).forEach(a => { const k2 = a.split(' / ').map(x => norm(x)).sort().join('|'); if (k2 !== key) bad(W, `alt "${a}" uses different blocks`); });
      if (e.t === 'fix' && !e.bad) bad(W, 'fix without bad sentence');
      if (bl.length < 2) bad(W, 'needs at least 2 blocks');
    } else if (e.t === 'pick') {
      if (!Array.isArray(e.o) || e.o.length < 2) bad(W, 'needs options'); else if (!(e.a >= 0 && e.a < e.o.length)) bad(W, 'answer index out of range');
      if (e.q2 && !e.q2.includes('___')) bad(W, 'q2 without ___');
      if (e.s) checkSentence(W, e.s);
    } else bad(W, `unknown type ${e.t}`);
    if (!e.why) bad(W, 'no explanation (why)');
  });
  console.log(`L${l.n} ${l.title}: ${l.teach.length} pages, ${l.ex.length} exercises`);
}
console.log(`TOTAL: ${ctx.GL.length} lessons, ${nEx} exercises, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
