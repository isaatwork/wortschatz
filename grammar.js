'use strict';
/* =====================================================================
   SATZBAU — the sentence-building trainer (A2 → B1)
   Lessons live in grammar/*.js and push into window.GL.
   A sentence is written as blocks:  "Morgen=tomorrow:T / muss=must:V / ich=I:S / gehen=go:VE"
     text=gloss:ROLE   (gloss = Birkenbihl word-for-word English, optional)
   Commas and the capital letter at the start are added automatically.
   ===================================================================== */
window.GL = window.GL || [];

const ROLES = {
  S:  { n: 'Subjekt', q: 'wer? was?', d: 'Who/what does the action. Always in the nominative.' },
  V:  { n: 'Verb', q: 'konjugiert', d: 'The conjugated verb. In a main clause it is ALWAYS in position 2.' },
  VE: { n: 'Verb-Ende', q: 'Infinitiv / Partizip / Präfix', d: 'The second part of the verb. It closes the verb bracket at the very end.' },
  VF: { n: 'Verb am Ende', q: 'konjugiert', d: 'After a verb kicker (weil, dass, wenn…) the conjugated verb is kicked to the very end.' },
  A:  { n: 'Akkusativ', q: 'wen? was?', d: 'The direct object — the thing or person the action happens to.' },
  D:  { n: 'Dativ', q: 'wem?', d: 'The indirect object — usually the person who receives something.' },
  G:  { n: 'Genitiv', q: 'wessen?', d: 'Belonging to someone/something.' },
  P:  { n: 'Präp.-Objekt', q: 'worauf? wofür? …', d: 'An object that the verb fixes with its own preposition (warten auf, denken an…).' },
  T:  { n: 'Zeit', q: 'wann? (Te)', d: 'TeKaMoLo — Temporal: when? Comes early.' },
  K:  { n: 'Grund', q: 'warum? (Ka)', d: 'TeKaMoLo — Kausal: why?' },
  M:  { n: 'Art & Weise', q: 'wie? (Mo)', d: 'TeKaMoLo — Modal: how? with whom?' },
  L:  { n: 'Ort', q: 'wo? wohin? (Lo)', d: 'TeKaMoLo — Lokal: where? Usually last before the verb end.' },
  N:  { n: 'Negation', q: 'nicht / kein', d: 'nicht stands before the part it negates, or near the end of the sentence.' },
  C:  { n: 'Position 0', q: 'und · aber · oder · denn · sondern', d: 'ADUSO connectors sit in position 0 — they don’t count, so the verb stays in position 2.' },
  J:  { n: 'Verbkicker', q: 'weil · dass · wenn · ob …', d: 'A subordinating conjunction: it opens a side clause and kicks the conjugated verb to the end.' },
  Q:  { n: 'Fragewort', q: 'wer · was · wann · wo …', d: 'A W-question word takes position 1, the verb follows in position 2.' },
  R:  { n: 'Reflexiv', q: 'sich', d: 'The reflexive pronoun (mich, dich, sich…). It stands right after the verb or subject.' },
  X:  { n: 'Ergänzung', q: 'wie? was?', d: 'The rest the verb needs: adjectives, nouns after sein/werden, etc.' }
};

const TOOLS = {
  pos: { icon: '🧱', name: 'Das Positionen-Modell', tag: 'every sentence has the same 5 slots', body: `
    <p>German linguists describe every sentence with the same slots (the <i>Feldermodell</i>). Learn these five and you can build any sentence:</p>
    <div class="slots"><span><b>0</b>und · aber</span><span><b>1</b>one block</span><span class="v"><b>2</b>VERB</span><span><b>…</b>middle</span><span class="v"><b>END</b>verb part</span></div>
    <p><b>Position 1</b> holds exactly one block — the subject, a time, a place, even a whole side clause. <b>Position 2</b> is always the conjugated verb. Everything else goes in the middle, and the second verb part closes the sentence.</p>` },
  v2: { icon: '2️⃣', name: 'V2-Regel', tag: 'the verb is always 2nd', body: `
    <p>In a main clause the <b>conjugated verb is always the 2nd block</b> — not the 2nd word.</p>
    <p class="ex">Ich <b>arbeite</b> heute. · Heute <b>arbeite</b> ich. · Im Büro <b>arbeite</b> ich heute.</p>
    <p>Whatever you put first, the subject simply jumps behind the verb (<i>Inversion</i>).</p>` },
  klammer: { icon: '🗜️', name: 'Die Satzklammer', tag: 'verb part 1 … verb part 2', body: `
    <p>When a verb has two parts they form a <b>bracket</b> around the middle of the sentence:</p>
    <p class="ex">Ich <b>muss</b> heute länger <b>arbeiten</b>. · Ich <b>rufe</b> dich später <b>an</b>. · Ich <b>habe</b> gestern lange <b>gearbeitet</b>.</p>
    <p>Part 1 (conjugated) = position 2. Part 2 (infinitive, prefix, participle) = the very end. Modal verbs, separable verbs, Perfekt, Passiv and Futur all use the same bracket.</p>` },
  tekamolo: { icon: '🧭', name: 'TeKaMoLo', tag: 'wann · warum · wie · wo', body: `
    <p>In the middle of the sentence, extra information usually comes in this order:</p>
    <div class="slots"><span class="r-T"><b>Te</b>wann?</span><span class="r-K"><b>Ka</b>warum?</span><span class="r-M"><b>Mo</b>wie?</span><span class="r-L"><b>Lo</b>wo?</span></div>
    <p class="ex">Ich fahre <b>morgen</b> <b>wegen des Termins</b> <b>mit dem Zug</b> <b>nach Köln</b>.</p>
    <p>German teachers also say <b>wa-wa-wi-wo</b> (wann, warum, wie, wo). It’s a strong default, not a law: any one of them can move to position 1 for emphasis.</p>` },
  aduso: { icon: '🔗', name: 'ADUSO · Verbkicker · Adverb', tag: 'the 3 families of connectors', body: `
    <p>Every connector belongs to one of three families — and each family puts the verb somewhere else:</p>
    <p><b>1. ADUSO = aber, denn, und, sondern, oder</b> → position 0, nothing changes.<br><span class="ex">…, <b>denn</b> ich <b>bin</b> krank.</span></p>
    <p><b>2. Verbkicker = weil, dass, wenn, ob, obwohl, als…</b> → verb to the END.<br><span class="ex">…, <b>weil</b> ich krank <b>bin</b>.</span></p>
    <p><b>3. Adverbs = deshalb, trotzdem, dann, danach…</b> → they take position 1, verb follows.<br><span class="ex">…, <b>deshalb</b> <b>bleibe</b> ich zu Hause.</span></p>` },
  mittel: { icon: '🎯', name: 'Ordnung im Mittelfeld', tag: 'who comes first in the middle', body: `
    <p>Three rules decide the order in the middle of the sentence:</p>
    <p><b>1. Pronouns before nouns.</b> <span class="ex">Ich gebe <b>es</b> meinem Kollegen.</span></p>
    <p><b>2. Two nouns: Dativ before Akkusativ</b> (person before thing). <span class="ex">Ich gebe <b>dem Chef</b> <b>den Bericht</b>.</span></p>
    <p><b>3. Two pronouns: Akkusativ before Dativ.</b> <span class="ex">Ich gebe <b>ihn</b> <b>ihm</b>.</span></p>
    <p>Short, already-known things come first; new, important information goes to the end.</p>` },
  kasus: { icon: '🎭', name: 'Die Kasus-Fragen', tag: 'wer · wen · wem · wessen', body: `
    <p>Ask the question — the answer tells you the case:</p>
    <div class="slots"><span class="r-S"><b>Nom</b>wer?</span><span class="r-A"><b>Akk</b>wen? was?</span><span class="r-D"><b>Dat</b>wem?</span><span class="r-G"><b>Gen</b>wessen?</span></div>
    <table class="tbl"><tr><th></th><th>der</th><th>das</th><th>die</th><th>Plural</th></tr>
    <tr><td>Nom</td><td>der</td><td>das</td><td>die</td><td>die</td></tr>
    <tr><td>Akk</td><td class="hl">den</td><td>das</td><td>die</td><td>die</td></tr>
    <tr><td>Dat</td><td class="hl">dem</td><td class="hl">dem</td><td class="hl">der</td><td class="hl">den +n</td></tr></table>
    <p>Only the masculine changes in the accusative (der → <b>den</b>). The dative changes everything.</p>` },
  praep: { icon: '📌', name: 'Präpositionen-Merksätze', tag: 'DOGFU · aus-bei-mit · wo/wohin', body: `
    <p><b>Always Akkusativ — DOGFU:</b> durch, ohne, gegen, für, um.</p>
    <p><b>Always Dativ:</b> aus, bei, mit, nach, seit, von, zu (+ gegenüber) — sing it like a little song.</p>
    <p><b>Two-way (Wechselpräpositionen):</b> an, auf, hinter, in, neben, über, unter, vor, zwischen.<br><b>wo?</b> (position) → Dativ: <span class="ex">Ich bin <b>im</b> Büro.</span><br><b>wohin?</b> (movement) → Akkusativ: <span class="ex">Ich gehe <b>ins</b> Büro.</span></p>
    <p>English teachers say: <i>accusative-cruisative, dative-stative</i>.</p>` },
  nicht: { icon: '🚫', name: 'Wo steht „nicht“?', tag: 'nicht vs. kein', body: `
    <p><b>kein</b> replaces <i>ein</i> or no article: <span class="ex">Ich habe <b>kein</b> Auto. · Ich habe <b>keine</b> Zeit.</span></p>
    <p><b>nicht</b> negates everything else:</p>
    <p>• whole sentence → near the end, but <b>before</b> the verb end: <span class="ex">Ich komme heute <b>nicht</b> mit.</span><br>
    • before place, manner, adjectives, prepositional objects: <span class="ex">Ich wohne <b>nicht</b> in Berlin.</span><br>
    • before one specific word for contrast: <span class="ex"><b>Nicht</b> ich, sondern du!</span></p>` },
  decode: { icon: '🔍', name: 'Dekodieren (Birkenbihl)', tag: 'word-for-word English', body: `
    <p>Vera F. Birkenbihl’s method: put a <b>literal, word-for-word translation</b> under every German word. It sounds strange — and that’s the point. You <i>see</i> German logic instead of translating it away.</p>
    <p class="ex">Morgen muss ich früher gehen.<br><i>Tomorrow must I earlier go.</i></p>
    <p>That’s the small grey line under every block in this app. Switch it off once you don’t need it.</p>` },
  treppe: { icon: '🪜', name: 'Die Satztreppe', tag: 'build a sentence step by step', body: `
    <p>Start tiny, add one piece at a time, and watch which parts move. (The same idea as the Michel Thomas method: build, don’t memorise.)</p>
    <p class="ex">Ich gehe.<br>Ich gehe nach Hause.<br>Ich gehe heute früh nach Hause.<br>Heute gehe ich früh nach Hause.<br>Heute muss ich früh nach Hause gehen.<br>…, weil ich heute früh nach Hause gehen muss.</p>` },
  signal: { icon: '🚦', name: 'Die Signal-Regel', tag: 'adjective endings in one rule', body: `
    <p>German wants to show gender and case <b>once</b> before a noun — like a signal.</p>
    <p><b>The article shows it</b> (der, die, das, den, dem…) → the adjective relaxes: just <b>-e</b> or <b>-en</b>.<br><span class="ex">der neu<b>e</b> Kollege · den neu<b>en</b> Kollegen · mit der neu<b>en</b> Kollegin</span></p>
    <p><b>The article is silent</b> (ein Mann / ein Kind look the same) → the adjective shows the signal: <span class="ex">ein neu<b>er</b> Laptop · ein neu<b>es</b> Handy</span></p>
    <p><b>No article at all</b> → the adjective does the article’s job: <span class="ex">schwarz<b>er</b> Kaffee · mit freundlich<b>en</b> Grüßen · bei schlecht<b>em</b> Wetter</span></p>
    <p>After der/die/das the ending is <b>-e</b> only in the five “easy” spots (Nominativ der/die/das, Akkusativ die/das) — <b>-en</b> everywhere else.</p>` },
  werden: { icon: '🔀', name: 'werden: 3 Jobs', tag: 'become · future · passive', body: `
    <p><b>werden</b> is the busiest verb in German. Look at what stands at the end of the sentence to know which job it has:</p>
    <p><b>1. alone / + noun or adjective → become</b><br><span class="ex">Ich <b>werde</b> Ingenieur. · Es <b>wird</b> kalt.</span></p>
    <p><b>2. + infinitive → future</b><br><span class="ex">Ich <b>werde</b> dich morgen <b>anrufen</b>.</span></p>
    <p><b>3. + Partizip II → passive</b><br><span class="ex">Das Auto <b>wird</b> gerade <b>repariert</b>.</span></p>
    <p>And <b>würde</b> + infinitive = <i>would</i> (Konjunktiv II): <span class="ex">Ich <b>würde</b> gern <b>kommen</b>.</span></p>` },
  redemittel: { icon: '🎤', name: 'Redemittel für die Prüfung', tag: 'ready-made frames for B1', body: `
    <p>The B1 exam (Goethe / telc / DTZ) rewards <b>clear frames</b>. Learn these and only change the content:</p>
    <p><b>Opinion:</b> <span class="ex">Meiner Meinung nach <b>ist</b> … · Ich bin der Meinung, dass … <b>ist</b>. · Ich finde es wichtig, … zu …</span></p>
    <p><b>Pro & contra:</b> <span class="ex">Einerseits <b>ist</b> …, andererseits <b>gibt</b> es … · Ein Vorteil ist, dass … · Ein Nachteil ist, dass …</span></p>
    <p><b>Experience:</b> <span class="ex">In meinem Heimatland <b>ist</b> das anders. · Ich habe die Erfahrung gemacht, dass …</span></p>
    <p><b>Letters:</b> <span class="ex">Sehr geehrte Damen und Herren, · ich schreibe Ihnen, weil … · Könnten Sie mir bitte mitteilen, ob …? · Mit freundlichen Grüßen</span></p>
    <p>Notice: every frame is just V2, a verb kicker or a zu-infinitive — the same rules from this course.</p>` },
  chunks: { icon: '🧩', name: 'Chunks', tag: 'learn phrases, not words', body: `
    <p>Fluent speakers don’t build every sentence from scratch — they reuse <b>chunks</b>: <i>Ich hätte gern…, Kann ich kurz…?, Es tut mir leid, dass…</i></p>
    <p>Learn a chunk once, understand <i>why</i> it is built like that, then swap the pieces: <span class="ex">Ich muss leider <b>früher gehen</b> → Ich muss leider <b>den Termin absagen</b>.</span></p>` }
};

/* ---------- parsing & display ---------- */
function gParse(str) {
  return String(str).split(' / ').map((b, i) => {
    const m = b.trim().match(/^(.*?)(?:=(.*?))?:([A-Z]{1,2})$/);
    return m ? { t: m[1].trim(), g: (m[2] || '').trim(), r: m[3], i } : { t: b.trim(), g: '', r: 'X', i };
  });
}
const COMMA_C = new Set(['aber', 'sondern', 'denn', 'doch']);
// the sentence as text, with automatic capital letter and commas
function gText(blocks, end = '.') {
  let out = '';
  blocks.forEach((b, k) => {
    let t = bt(b);
    if (k > 0 && /^,/.test(b.t)) { out += ', ' + t; return; }
    if (k > 0) {
      const prev = blocks[k - 1];
      const comma = (b.r === 'J' && prev.r !== 'C') || (b.r === 'C' && COMMA_C.has(t.toLowerCase())) || (prev.r === 'VF' && b.r !== 'J' && b.r !== 'C' && k < blocks.length);
      out += (comma ? ', ' : ' ');
    }
    out += t;
  });
  out = out.charAt(0).toUpperCase() + out.slice(1);
  return out + (/[.?!]$/.test(out) ? '' : end);
}
// block text without the markers: leading "," (comma before it) and "^" (keep capital letter)
function bt(b) { return b.t.replace(/^,\s*/, '').replace(/^\^/, ''); }
const tileText = (b, first) => { const t = bt(b); return first && !b.t.startsWith('^') ? t.charAt(0).toLowerCase() + t.slice(1) : t; };
const gNorm = s => String(s).toLowerCase().replace(/[.,!?;:„“"']/g, '').replace(/\s+/g, ' ').trim();

// split into units: a whole verb-kicker clause counts as one unit (it can fill position 1)
function gUnits(blocks) {
  const units = []; let k = 0;
  while (k < blocks.length) {
    if (blocks[k].r === 'J') { const u = []; while (k < blocks.length) { u.push(blocks[k]); if (blocks[k].r === 'VF') { k++; break; } k++; } units.push(u); }
    else units.push([blocks[k++]]);
  }
  return units;
}
// units that stand before position 1: ADUSO words, and a „je …“ clause (je mehr …, desto …)
const gZero = u => (u.length === 1 && u[0].r === 'C') || (u[0].r === 'J' && /^je$/i.test(bt(u[0])));
// position labels for the main clause: 0, 1, 2, Ende
function gPositions(blocks) {
  const lab = new Array(blocks.length).fill('');
  const units = gUnits(blocks); let pos = 0, idx = 0;
  const vUnit = units.findIndex(u => u.length === 1 && u[0].r === 'V');
  units.forEach((u, ui) => {
    const isC = gZero(u) && pos === 0 && ui < vUnit;
    if (isC) lab[idx] = '0';
    else { pos++; if (vUnit >= 0 && ui === vUnit) lab[idx] = String(pos); else if (pos === 1 && vUnit > ui) lab[idx] = '1'; }
    u.forEach((b, j) => { if (b.r === 'VF') lab[idx + j] = 'Ende'; });
    idx += u.length;
  });
  // a VE block closing the main clause
  const mainVE = blocks.map((b, k) => b.r === 'VE' ? k : -1).filter(k => k >= 0);
  mainVE.forEach(k => { lab[k] = 'Ende'; });
  return lab;
}
function gSentenceHTML(str, opts = {}) {
  const blocks = typeof str === 'string' ? gParse(str) : str;
  const lab = gPositions(blocks); const end = opts.end || '.';
  const gloss = S.gram.gloss !== false;
  const chips = blocks.map((b, k) => {
    const R = ROLES[b.r] || ROLES.X;
    return `<button class="blk r-${b.r}" data-act="g-blk" data-r="${b.r}" data-t="${esc(bt(b))}">${lab[k] ? `<em>${lab[k]}</em>` : ''}<i>${R.n}</i><b>${esc(k === 0 ? cap(bt(b)) : bt(b))}</b>${gloss && b.g ? `<u>${esc(b.g)}</u>` : ''}</button>`;
  }).join('');
  const txt = gText(blocks, end);
  return `<div class="sent"><div class="blks">${chips}</div>
    <div class="sent-foot"><span class="de">${esc(txt)}</span><button class="say" data-act="speak" data-text="${esc(txt)}" aria-label="Speak">${ICON.speak}</button></div>
    ${opts.en ? `<div class="sent-en">${esc(opts.en)}</div>` : ''}<div class="blk-why"></div></div>`;
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_(.+?)_/g, '<i>$1</i>');

/* ---------- progress ---------- */
const gKey = (lid, i) => lid + ':' + i;
const gLesson = id => GL.find(l => l.id === id);
function gStats(l) {
  let seen = 0, solid = 0;
  l.ex.forEach((e, i) => { const c = S.gram.cards[gKey(l.id, i)]; if (c) { seen++; if (c.s === 'review') solid++; } });
  return { seen, solid, total: l.ex.length };
}
function gDue() {
  const now = Date.now(); const out = [];
  for (const [k, c] of Object.entries(S.gram.cards)) {
    const [lid, i] = k.split(':'); const l = gLesson(lid);
    if (l && l.ex[+i] && c.s !== 'new' && c.due <= now) out.push(k);
  }
  return out;
}
function gNextLesson() { return GL.slice().sort((a, b) => a.n - b.n).find(l => !S.gram.done[l.id]); }

/* ---------- grammar tab ---------- */
let gs = null;          // running practice session
let gview = null;       // { id, page } when reading a lesson
const SYLLABUS = [
  [1, 'A2', 'Das Verb auf Platz 2'], [2, 'A2', 'Fragen & Aufforderungen'], [3, 'A2', 'Die Satzklammer'], [4, 'A2', 'Verneinung: nicht & kein'],
  [5, 'A2', 'Die Fälle: wer, wen, wem'], [6, 'A2', 'Ordnung im Mittelfeld'], [7, 'A2', 'Präpositionen'], [8, 'A2', 'Das Perfekt'],
  [9, 'A2', 'Präteritum & Plusquamperfekt'], [10, 'A2', 'ADUSO & Adverbien'], [11, 'A2', 'weil, dass, wenn, ob'], [12, 'B1', 'Zeit-Nebensätze'],
  [13, 'B1', 'obwohl, damit, um … zu'], [14, 'B1', 'Infinitiv mit zu'], [15, 'B1', 'Relativsätze'], [16, 'B1', 'Adjektivendungen'],
  [17, 'B1', 'Komparativ & Superlativ'], [18, 'B1', 'Reflexive Verben'], [19, 'B1', 'Verben mit Präpositionen'], [20, 'B1', 'Konjunktiv II'],
  [21, 'B1', 'Das Passiv'], [22, 'B1', 'Futur & lassen'], [23, 'B1', 'Genitiv & n-Deklination'], [24, 'B1', 'Zweiteilige Konnektoren']
];

function renderGrammar(v) {
  if (gs) return renderGSession(v);
  if (gview) return renderLesson(v);
  const due = gDue().length; const next = gNextLesson();
  let html = `<h2 style="margin-bottom:4px">Satzbau</h2><p class="hintline" style="margin:0 0 14px">A2 → B1 · learn how every German sentence is built — and why.</p>`;
  if (due) html += `<section class="g-hero"><div><div class="g-big">${due}</div><div class="muted">sentence${due === 1 ? '' : 's'} to review</div></div><button class="btn primary" data-act="g-review">Review</button></section>`;
  else if (next) html += `<section class="g-hero"><div><div class="muted" style="font-size:13px;font-weight:700">Up next · Lektion ${next.n}</div><div class="g-title">${esc(next.title)}</div><div class="muted" style="font-size:13px">${esc(next.sub)}</div></div><button class="btn primary" data-act="g-open" data-id="${next.id}">Start</button></section>`;
  html += `<h3>Werkzeugkasten · the methods</h3><div class="tools">${Object.entries(TOOLS).map(([k, t]) => `<button class="tool" data-act="g-tool" data-k="${k}"><span>${t.icon}</span><b>${esc(t.name)}</b><i>${esc(t.tag)}</i></button>`).join('')}</div>`;
  html += `<div class="setting" style="border:0;padding:14px 2px 0"><div><div class="t">Word-for-word line</div><div class="d">Show the literal English under each block (Birkenbihl decoding)</div></div><button class="toggle ${S.gram.gloss !== false ? 'on' : ''}" data-act="g-gloss" aria-label="Word-for-word line"></button></div>`;
  html += `<h3>Lektionen</h3><div class="lessons">`;
  for (const [n, lvl, title] of SYLLABUS) {
    const l = GL.find(x => x.n === n);
    if (!l) { html += `<div class="lesson soon" style="--c:var(--${lvl})"><span class="ln">${n}</span><div class="m"><div class="t">${esc(title)}</div><div class="sub">${lvl} · coming soon</div></div></div>`; continue; }
    const st = gStats(l); const done = !!S.gram.done[l.id]; const isNext = next && next.id === l.id;
    html += `<div class="lesson ${isNext ? 'next' : ''}" style="--c:var(--${l.lvl})" data-act="g-open" data-id="${l.id}"><span class="ln">${done ? '✓' : n}</span>
      <div class="m"><div class="t">${esc(l.title)}</div><div class="sub">${l.lvl} · ${esc(l.sub)}</div>
      <div class="pb"><i style="width:${st.solid / st.total * 100}%"></i><b style="width:${st.seen / st.total * 100}%"></b></div></div><span class="chev">›</span></div>`;
  }
  v.innerHTML = html + '</div>';
}

/* ---------- lesson reading ---------- */
function renderLesson(v) {
  const l = gLesson(gview.id); const pages = l.teach; const p = Math.min(gview.page, pages.length);
  let body;
  if (p < pages.length) {
    const pg = pages[p];
    body = `${pg.h ? `<h3 style="margin-top:6px">${esc(pg.h)}</h3>` : ''}${pg.p ? `<p class="g-p">${md(pg.p)}</p>` : ''}
      ${(pg.s ? [pg] : []).concat(pg.more || []).map(x => gSentenceHTML(x.s, { en: x.en, end: x.end })).join('')}
      ${pg.ladder ? `<div class="ladder2">${pg.ladder.map((x, i) => `<div class="step"><span>${i + 1}</span>${gSentenceHTML(x.s, { en: x.en, end: x.end })}</div>`).join('')}</div>` : ''}
      ${pg.note ? `<div class="tip" style="margin-top:12px">${md(pg.note)}</div>` : ''}
      ${pg.tools ? `<div class="chips">${pg.tools.map(k => `<button class="chip" data-act="g-tool" data-k="${k}">${TOOLS[k].icon} ${esc(TOOLS[k].name)}</button>`).join('')}</div>` : ''}`;
  } else {
    const st = gStats(l);
    body = `<div class="g-done"><div style="font-size:44px">🏗️</div><h3 style="margin:8px 0">Now you build</h3>
      <p class="muted" style="line-height:1.5">${l.ex.length} sentences. Build them from blocks, change them, fix mistakes. Every answer is explained by its rule.${st.seen ? ` You’ve practised ${st.seen} of them before.` : ''}</p>
      <button class="btn primary big block" data-act="g-practice" data-id="${l.id}">Start practice</button>
      <button class="btn ghost block sm" data-act="g-ai" data-id="${l.id}" style="margin-top:8px">🤖 Practise more with AI</button></div>`;
  }
  const dots = Array.from({ length: pages.length + 1 }, (_, i) => `<i class="${i === p ? 'on' : ''}"></i>`).join('');
  v.innerHTML = `<div class="g-top"><button class="icon-btn" data-act="g-back" aria-label="Back">${ICON.close}</button><div class="g-crumb">Lektion ${l.n} · ${l.lvl}</div><div class="dots">${dots}</div></div>
    <h2 style="margin:6px 0 2px">${esc(l.title)}</h2><p class="hintline" style="margin:0 0 6px">${esc(l.sub)}</p>
    <div class="g-page">${body}</div>
    <div class="row-btns" style="margin-top:16px">${p > 0 ? `<button class="btn" data-act="g-page" data-d="-1">← Back</button>` : ''}${p < pages.length ? `<button class="btn primary" data-act="g-page" data-d="1">${p === pages.length - 1 ? 'To the exercises →' : 'Next →'}</button>` : ''}</div>`;
}

/* ---------- practice session ---------- */
function gStart(keys, kind, lid) {
  if (!keys.length) { toast('Nothing to practise'); return; }
  gs = { kind, lid, queue: keys.slice(), i: 0, done: 0, right: 0, retried: new Set(), cur: null };
  gNext(); render();
}
function gNext() {
  if (gs.i >= gs.queue.length) { gs.cur = null; return; }
  const key = gs.queue[gs.i]; const [lid, i] = key.split(':'); const l = gLesson(lid); const ex = l.ex[+i];
  const cur = { key, l, ex, state: 'ask', typed: false };
  if (ex.t === 'build' || ex.t === 'fix') {
    const target = gParse(ex.s);
    const tiles = target.map((b, k) => ({ id: 't' + k, text: tileText(b, k === 0), b }));
    (ex.x || []).forEach((x, k) => tiles.push({ id: 'x' + k, text: x, b: { t: x, r: '?', extra: true } }));
    cur.target = target; cur.bank = shuffle(tiles.slice());
    if (cur.bank.map(t => t.id).join() === tiles.map(t => t.id).join() && tiles.length > 1) cur.bank.reverse();
    cur.placed = [];
  }
  gs.cur = cur;
}
function renderGSession(v) {
  const c = gs.cur; const total = gs.queue.length;
  const top = `<div class="s-top"><button class="icon-btn" data-act="g-end" aria-label="End">${ICON.close}</button><div class="prog"><i style="width:${gs.i / total * 100}%"></i></div><span class="muted" style="font-size:13px;font-weight:700;min-width:44px;text-align:right">${Math.min(gs.i + 1, total)}/${total}</span></div>`;
  if (!c) {
    const pct = gs.done ? Math.round(gs.right / gs.done * 100) : 0;
    v.innerHTML = top + `<div class="g-done" style="margin-top:30px"><div style="font-size:54px">${pct >= 80 ? '🏆' : pct >= 50 ? '💪' : '🌱'}</div>
      <h2>${pct >= 80 ? 'Stark!' : pct >= 50 ? 'Gut gemacht!' : 'Weiter so!'}</h2><p class="muted">${gs.right} of ${gs.done} right on the first try (${pct}%).<br>Your sentences will come back for review right before you’d forget them.</p>
      <button class="btn primary big block" data-act="g-end">Done</button>
      ${gs.lid ? `<button class="btn ghost block sm" data-act="g-ai" data-id="${gs.lid}" style="margin-top:8px">🤖 Practise more with AI</button>` : ''}</div>`;
    return;
  }
  const ex = c.ex; let body = '';
  const kindLabel = { build: '🧱 Build the sentence', fix: '🔧 Fix the mistake', pick: '🎯 Choose' }[ex.t];
  body += `<div class="g-kind">${kindLabel}<span>Lektion ${c.l.n}</span></div><div class="g-q">${md(ex.q || '')}</div>`;
  if (ex.t === 'fix') body += `<div class="g-bad">✗ ${esc(ex.bad)}</div>`;
  if (ex.show) body += `<div class="g-given">${gSentenceHTML(ex.show, { end: ex.end })}</div>`;
  if (ex.t === 'pick') {
    const parts = ex.q2 ? ex.q2 : '';
    if (parts) body += `<div class="g-gap">${esc(parts).replace('___', `<span class="gap">${c.state === 'ask' ? '&nbsp;?&nbsp;' : esc(ex.o[c.choice])}</span>`)}</div>`;
    body += `<div class="g-opts">${ex.o.map((o, k) => {
      let cls = ''; if (c.state !== 'ask') cls = k === ex.a ? 'ok' : (k === c.choice ? 'bad' : 'dim');
      return `<button class="opt ${cls}" ${c.state === 'ask' ? `data-act="g-pick" data-k="${k}"` : 'disabled'}>${esc(o)}</button>`;
    }).join('')}</div>`;
  } else if (c.state === 'ask') {
    if (c.typed) {
      body += `<form class="type-row" data-form="g-type" style="margin-top:14px"><input id="gans" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" lang="de" placeholder="Type the German sentence…"><button class="btn primary" type="submit">Check</button></form>
        <button class="btn ghost sm block" data-act="g-typed" style="margin-top:8px">🧱 Use blocks instead</button>`;
    } else {
      body += `<div class="g-line ${c.placed.length ? '' : 'empty'}">${c.placed.length ? c.placed.map(t => `<button class="tile in" data-act="g-unplace" data-id="${t.id}">${esc(t.text)}</button>`).join('') : '<span>Tap the blocks in the right order</span>'}</div>
        <div class="g-bank">${c.bank.map(t => `<button class="tile ${c.placed.includes(t) ? 'used' : ''}" data-act="g-place" data-id="${t.id}" ${c.placed.includes(t) ? 'disabled' : ''}>${esc(t.text)}</button>`).join('')}</div>
        <div class="row-btns" style="margin-top:14px"><button class="btn sm" data-act="g-typed">⌨️ Type it</button><button class="btn primary" data-act="g-check" ${c.placed.length ? '' : 'disabled style="opacity:.5"'}>Check</button></div>`;
    }
  }
  if (c.state !== 'ask') {
    const ok = c.state === 'right';
    body += `<div class="g-res ${ok ? 'ok' : 'bad'}"><b>${ok ? '✓ Richtig!' : '✗ Not quite'}</b>${c.yours ? `<div class="yours">You: ${esc(c.yours)}</div>` : ''}${c.msgs && c.msgs.length ? c.msgs.map(m => `<p>${m}</p>`).join('') : ''}</div>`;
    const sol = ex.t === 'pick' ? (ex.s || null) : ex.s;
    if (sol) body += gSentenceHTML(sol, { en: ex.en, end: ex.end });
    if (ex.why) body += `<div class="g-why">💡 ${md(ex.why)}</div>`;
    body += `<button class="btn primary big block" data-act="g-next" style="margin-top:14px">Weiter</button>`;
  }
  v.innerHTML = top + `<div class="g-ex">${body}</div>`;
  if (c.typed && c.state === 'ask') $('#gans')?.focus({ preventScroll: true });
}

/* ---------- checking & rule-based feedback ---------- */
function gAccepted(ex) {
  const list = [gParse(ex.s).map(b => gNorm(b.t.replace(/^\^/, '')))];
  (ex.alt || []).forEach(a => list.push(a.split(' / ').map(x => gNorm(x.replace(/:[A-Z]{1,2}$/, '').replace(/=.*$/, '').replace(/^\^/, '')))));
  return list;
}
const RN = r => (ROLES[r] || ROLES.X).n;
function gDiagnose(placed, c) {
  const ex = c.ex, target = c.target, msgs = [];
  if (placed.some(t => t.b.extra)) { const x = placed.find(t => t.b.extra); msgs.push(ex.xwhy || `<b>„${esc(x.text)}“</b> doesn’t belong in this sentence.`); }
  const real = placed.filter(t => !t.b.extra).map(t => t.b);
  if (real.length < target.length) { msgs.push(`Some blocks are still missing — every block is needed.`); return msgs; }
  const tu = gUnits(target), uu = gUnits(real);
  const vIdx = units => { let p = 0; for (let k = 0; k < units.length; k++) { const u = units[k]; if (gZero(u) && p === 0) continue; if (u.length === 1 && u[0].r === 'V') return p; p++; } return -1; };
  const tv = vIdx(tu), uv = vIdx(uu); const vb = target.find(b => b.r === 'V');
  if (vb && tv !== uv) {
    if (tv === 1) msgs.push(`<b>V2-Regel:</b> the conjugated verb <b>„${esc(vb.t)}“</b> must be the <b>2nd block</b> of the main clause. ${uv === 0 ? 'Starting with the verb makes it a yes/no question or a command.' : 'Whatever stands in position 1, the verb comes right after it — the subject then moves behind the verb.'}`);
    else if (tv === 0) msgs.push(`<b>Verb first:</b> in a yes/no question or a command, the conjugated verb <b>„${esc(vb.t)}“</b> opens the sentence.`);
  }
  // verb bracket: VE must close the main clause
  target.forEach((b, k) => {
    if (b.r !== 'VE') return; const after = target.slice(k + 1).filter(x => x.r !== 'J' && x.r !== 'VF' && !inSub(target, x));
    if (after.length) return; // not clause-final in target
    const pos = real.indexOf(b); const rest = real.slice(pos + 1).filter(x => !inSub(real, x));
    if (rest.length) msgs.push(`<b>Satzklammer:</b> <b>„${esc(b.t)}“</b> is the second part of the verb — it closes the bracket at the very <b>end</b>.`);
  });
  // verb kicker: VF at the end of its clause
  for (const u of uu) if (u[0].r === 'J') { const f = u.findIndex(x => x.r === 'VF'); if (f >= 0 && f !== u.length - 1 || (f < 0)) { const vf = target.find(x => x.r === 'VF'); msgs.push(`<b>Verbkicker:</b> after <b>„${esc(u[0].t)}“</b> the conjugated verb${vf ? ` <b>„${esc(vf.t)}“</b>` : ''} goes to the very <b>end</b> of that clause.`); break; } }
  const cb = target.find(b => b.r === 'C'); if (cb && target.indexOf(cb) === 0 && real[0] !== cb) msgs.push(`<b>ADUSO:</b> <b>„${esc(cb.t)}“</b> sits in position 0, at the very start — it doesn’t count, the verb is still 2nd.`);
  if (!msgs.length) {
    // closest accepted order → first block in the wrong place
    const acc = gAccepted(ex); const mine = real.map(b => gNorm(b.t.replace(/^\^/, '')));
    let best = acc[0], bs = -1; for (const a of acc) { let s = 0; while (s < a.length && a[s] === mine[s]) s++; if (s > bs) { bs = s; best = a; } }
    const want = target.find(b => gNorm(b.t.replace(/^\^/, '')) === best[bs]);
    if (want) {
      const R = ROLES[want.r] || ROLES.X; let hint = R.d;
      if ('TKML'.includes(want.r) && want.r.length === 1) hint = `<b>TeKaMoLo:</b> wann → warum → wie → wo.`;
      if (want.r === 'D' || want.r === 'A') hint = `<b>Mittelfeld:</b> pronouns first. Two nouns → Dativ before Akkusativ. Two pronouns → Akkusativ before Dativ.`;
      if (want.r === 'N') hint = `<b>nicht</b> goes before the part it negates (place, manner, adjective) or near the end — but before the verb end.`;
      msgs.push(`Look at <b>„${esc(want.t.replace(/^\^/, ''))}“</b> (${R.n} · ${R.q}). ${hint}`);
    }
  }
  return msgs;
}
function inSub(blocks, x) { // is block x inside a verb-kicker clause?
  let inside = false; for (const b of blocks) { if (b.r === 'J') inside = true; if (b === x) return inside; if (b.r === 'VF') inside = false; } return false;
}
function gGradeCurrent(right) {
  const c = gs.cur; const card = S.gram.cards[c.key] || (S.gram.cards[c.key] = newCard());
  const first = !gs.retried.has(c.key);
  if (first) { gs.done++; if (right) gs.right++; }
  schedule(card, right ? (first ? 3 : 2) : 1, Date.now());
  if (!right && !gs.retried.has(c.key)) { gs.retried.add(c.key); gs.queue.push(c.key); }
  const lg = todayLog(); lg.gram = (lg.gram || 0) + 1; save();
}
function gCheckBuild() {
  const c = gs.cur; const mine = c.placed.filter(t => !t.b.extra).map(t => gNorm(t.b.t.replace(/^\^/, '')));
  const right = !c.placed.some(t => t.b.extra) && gAccepted(c.ex).some(a => a.length === mine.length && a.every((x, k) => x === mine[k]));
  c.yours = right ? '' : gText(c.placed.map(t => t.b.extra ? { t: t.text, r: '?' } : t.b), c.ex.end);
  c.msgs = right ? [] : gDiagnose(c.placed, c);
  c.state = right ? 'right' : 'wrong'; gGradeCurrent(right);
  if (right && S.settings.autoSpeak) speak(gText(c.target, c.ex.end));
}
function gCheckTyped(val) {
  const c = gs.cur; const v = gNorm(val);
  const right = gAccepted(c.ex).some(a => gNorm(a.join(' ')) === v);
  c.yours = right ? '' : val; c.msgs = right ? [] : ['Compare your sentence with the blocks below — check the verb positions first.'];
  if (!right) { // try to diagnose by mapping typed words onto blocks
    const words = v.split(' '); const blocks = c.target.slice(); const order = [];
    let k = 0; while (k < words.length) { const b = blocks.find(b => { const bw = gNorm(b.t.replace(/^\^/, '')).split(' '); return bw.every((w, j) => words[k + j] === w); }); if (!b) break; order.push({ b, text: b.t }); blocks.splice(blocks.indexOf(b), 1); k += gNorm(b.t).split(' ').length; }
    if (order.length === c.target.length) c.msgs = gDiagnose(order, c);
  }
  c.state = right ? 'right' : 'wrong'; gGradeCurrent(right);
  if (right && S.settings.autoSpeak) speak(gText(c.target, c.ex.end));
}

function gAIPrompt(l) {
  return `I'm learning German (A2 → B1) and I want to understand how sentences are built, not just memorise them.\n\nToday's grammar topic: "${l.title}" — ${l.sub}.\nKey rules: ${l.rules || l.sub}\n\nPlease:\n1. Explain the rule briefly in English with 3 everyday or work examples. For each one, show the sentence positions (position 1 / verb in position 2 / middle / end) and why each word stands where it does.\n2. Give me 6 English sentences, one at a time, to translate into German. Wait for my answer, correct it, and explain every mistake by the rule.\n3. Then do a short role-play (e.g. at work, the landlord or an appointment) where I have to use this structure. Keep your German at A2–B1 level.`;
}

/* ---------- actions ---------- */
const GACT = {
  'g-tool': el => { const t = TOOLS[el.dataset.k]; openSheet(`<div class="tool-sheet"><div style="font-size:38px">${t.icon}</div><h2 style="margin:6px 0 2px">${esc(t.name)}</h2><p class="hintline" style="margin:0 0 10px">${esc(t.tag)}</p>${t.body}</div>`); },
  'g-gloss': () => { S.gram.gloss = S.gram.gloss === false; save(); render(true); },
  'g-open': el => { gview = { id: el.dataset.id, page: 0 }; render(); },
  'g-back': () => { gview = null; render(); },
  'g-page': el => { gview.page = Math.max(0, gview.page + (+el.dataset.d)); render(); },
  'g-practice': el => { const l = gLesson(el.dataset.id); gview = null; gStart(l.ex.map((_, i) => gKey(l.id, i)), 'learn', l.id); },
  'g-review': () => gStart(shuffle(gDue()).slice(0, 25), 'review', null),
  'g-end': () => { if (gs && gs.kind === 'learn' && !gs.cur && gs.lid) S.gram.done[gs.lid] = S.gram.done[gs.lid] || Date.now(); save(); gs = null; render(); },
  'g-place': el => { const c = gs.cur; const t = c.bank.find(x => x.id === el.dataset.id); if (t && !c.placed.includes(t)) c.placed.push(t); render(true); },
  'g-unplace': el => { const c = gs.cur; c.placed = c.placed.filter(x => x.id !== el.dataset.id); render(true); },
  'g-typed': () => { gs.cur.typed = !gs.cur.typed; render(true); },
  'g-check': () => { gCheckBuild(); render(true); },
  'g-pick': el => { const c = gs.cur; c.choice = +el.dataset.k; const right = c.choice === c.ex.a; c.state = right ? 'right' : 'wrong';
    c.msgs = right ? [] : (c.ex.wrong && c.ex.wrong[c.choice] ? [md(c.ex.wrong[c.choice])] : []); gGradeCurrent(right);
    if (right && c.ex.s && S.settings.autoSpeak) speak(gText(gParse(c.ex.s), c.ex.end)); render(true); },
  'g-next': () => { gs.i++; gNext(); render(); },
  'g-blk': (el, e) => { e.stopPropagation(); const R = ROLES[el.dataset.r] || ROLES.X; const box = el.closest('.sent')?.querySelector('.blk-why');
    if (box) { box.innerHTML = `<b class="r-${el.dataset.r}">${esc(el.dataset.t)}</b> → <b>${R.n}</b> <span class="muted">(${esc(R.q)})</span><br>${esc(R.d)}`; box.classList.add('on'); } },
  'g-ai': el => { const l = gLesson(el.dataset.id); const txt = gAIPrompt(l);
    openSheet(`<h2 style="margin:4px 0">🤖 Practise with AI</h2><p class="hintline" style="margin:0 0 10px">Copy this, paste it into ChatGPT, Claude or any AI chat, and it becomes your private tutor for <b>${esc(l.title)}</b>.</p>
      <textarea class="inp" id="aiPrompt" rows="12" readonly style="font-size:13px;line-height:1.45">${esc(txt)}</textarea>
      <button class="btn primary block" data-act="g-copy" style="margin-top:10px">Copy prompt</button>`); },
  'g-copy': async () => { const ta = $('#aiPrompt'); try { await navigator.clipboard.writeText(ta.value); toast('Copied — paste it into your AI chat'); } catch (e) { ta.select(); document.execCommand('copy'); toast('Copied'); } }
};
document.addEventListener('submit', e => { if (e.target.dataset.form === 'g-type') { gCheckTyped($('#gans').value); render(true); } });
