// Checks the course word files for format mistakes: node tools/validate-course.js
// Line format:  German (with der/die/das) | plural (no article, or empty) | English | German sentence with [target] | English sentence
// Unit header:  # LEVEL | emoji | Unit title
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'course');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const norm = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const seen = new Map(); let errors = 0, total = 0;
const err = (f, n, msg, line) => { errors++; console.log(`${f}:${n}  ${msg}\n    ${line}`); };
for (const lvl of LEVELS) {
  const f = lvl.toLowerCase() + '.txt', p = path.join(dir, f);
  if (!fs.existsSync(p)) { console.log(`${lvl}: (no file yet)`); continue; }
  const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
  let unit = null, count = 0, units = 0;
  lines.forEach((line, i) => {
    const n = i + 1; if (!line.trim()) return;
    if (line.startsWith('#')) {
      const h = line.slice(1).split('|').map(s => s.trim());
      if (h.length !== 3 || h[0] !== lvl || !h[2]) err(f, n, 'bad unit header', line);
      unit = h[2]; units++; return;
    }
    if (!unit) err(f, n, 'word before first unit header', line);
    const parts = line.split('|');
    if (parts.length !== 5) return err(f, n, `expected 5 fields, got ${parts.length}`, line);
    const [de, pl, en, sde, sen] = parts.map(s => s.trim());
    const m = de.match(/^(der|die|das)\s+(.+)$/);
    if (/^(Der|Die|Das)\s/.test(de)) err(f, n, 'article must be lowercase', line);
    if (pl && !m) err(f, n, 'plural given but no article', line);
    if (!de || !en || !sde || !sen) err(f, n, 'empty field', line);
    const br = sde.match(/\[[^\]]+\]/g) || [];
    if (br.length !== 1) err(f, n, `need exactly one [target] in sentence, found ${br.length}`, line);
    if (/[\[\]]/.test(sen)) err(f, n, 'brackets in English sentence', line);
    if (!/[.!?…]$/.test(sde) || !/[.!?…"]$/.test(sen)) err(f, n, 'sentence should end with punctuation', line);
    // a word (lemma + article) may appear only once in the whole course
    const key = norm(m ? m[2] : de) + ':' + (m ? m[1] : '');
    if (seen.has(key)) err(f, n, `duplicate of ${seen.get(key)}`, line); else seen.set(key, `${f}:${n}`);
    count++; total++;
  });
  console.log(`${lvl}: ${count} words in ${units} units`);
}
console.log(`TOTAL: ${total} words, ${errors} problem(s)`);
process.exit(errors ? 1 : 0);
