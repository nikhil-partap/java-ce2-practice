// Builds topics/steps.js from steps-1.js and steps-2.js (the learning path) and steps-3.js (the exam questions). Expected outputs are never typed by hand:
// every model solution is compiled and run on the local JDK with the same harness the site uses.
// Also checks that every starter really fails, that outputs are the same on a second run, and the MCQs marked run:true.
// Usage: node tools/build.js [id ...]   (with ids: only check those, write nothing)
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const harness = fs.readFileSync(__dirname + '/harness.java', 'utf8');
const only = process.argv.slice(2), b64 = s => Buffer.from(s).toString('base64');
const stages = [], steps = [], bad = [], wants = {};
const T = (id, lect, title, sub) => stages.push({ id, lect, title, sub });
const S = (n, kind, title, q, io, learn, hint, code, inputs, need, want) => {
  const start = code.replace(/«([^¦»]*)(?:¦([^»]*))?»/g, (m, a, b) => b === undefined ? '____' : b);
  const sol = code.replace(/«([^¦»]*)(?:¦[^»]*)?»/g, '$1');
  const s = { n, stage: stages[stages.length - 1].id, kind, title, q, io, start, hint, sol, inputs };
  if (learn) s.learn = { t: learn[0], c: learn[1] };
  if (need) s.need = need.map(([re, msg]) => [re.source, msg]);
  steps.push(s); wants[n] = want || [];
};
require('./steps-1.js')(T, S);
require('./steps-2.js')(T, S);
const path1 = steps.length, stages1 = stages.length;   // what follows is the exam part
require('./steps-3.js')(T, S);
if (path1 > 30) bad.push('the learning path has ' + path1 + ' steps, more than 30');

function run(code, inputs) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jp-'));
  try {
    fs.writeFileSync(dir + '/Main.java', code); fs.writeFileSync(dir + '/A0.java', harness);
    const c = spawnSync('javac', ['-encoding', 'UTF-8', '--release', '17', 'Main.java', 'A0.java'], { cwd: dir, encoding: 'utf8' });
    if (c.status) return { compile: c.stderr };
    const r = spawnSync('java', ['A0'], { cwd: dir, encoding: 'utf8', input: inputs.map(b64).join('\n') + '\n' });
    const out = [], err = [];
    r.stdout.replace(/\r/g, '').replace(/---CASE (\d+)---\n([\s\S]*?)\n---ERR \1---\n([\s\S]*?)\n(?=---CASE|$)/g, (m, k, o, e) => { out[k - 1] = tidy(o); err[k - 1] = e.trim(); });
    return { out, err };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
const tidy = s => s.split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();

for (const s of steps) {
  if (only.length && !only.includes(s.n)) continue;
  const a = run(s.sol, s.inputs);
  if (a.compile || a.err.some(Boolean) || a.out.length !== s.inputs.length) { bad.push(s.n + ' SOLUTION: ' + (a.compile || a.err.join('|') || 'cases missing')); continue; }
  const b = run(s.sol, s.inputs);
  if (JSON.stringify(a.out) !== JSON.stringify(b.out)) bad.push(s.n + ' gives different outputs on two runs');
  (s.need || []).forEach(([re]) => { if (!new RegExp(re).test(s.sol)) bad.push(s.n + ' solution breaks its own rule ' + re); });
  s.expected = a.out;
  wants[s.n].forEach((w, i) => { if (w !== null && tidy(w) !== a.out[i]) bad.push(`${s.n} sample ${i + 1}: TestPad says ${JSON.stringify(w)}, the solution says ${JSON.stringify(a.out[i])}`); });
  if (s.start.includes('____')) { if (s.kind !== 'gap') bad.push(s.n + ' has ____ but is not a gap step'); }
  else {
    const w = run(s.start, s.inputs);
    if (!w.compile && !w.err.some(Boolean) && JSON.stringify(w.out) === JSON.stringify(a.out)) bad.push(s.n + ' STARTER already passes');
  }
  if (/[^\x00-\x7f]/.test(s.sol + s.start)) bad.push(s.n + ' has a non-ASCII character in its code');
  console.log(s.n.padEnd(4), s.kind.padEnd(7), 'different outputs', new Set(a.out).size + '/' + a.out.length, JSON.stringify(a.out[0]).slice(0, 90));
}
if (!only.length) {
  global.window = {}; require('../topics/mcq.js');
  window.MCQ.forEach(t => {
    if (!stages.some(s => s.id === t.id)) bad.push('MCQ topic ' + t.id);
    t.questions.forEach((q, i) => {
      if (q.o.length !== 4 || new Set(q.o).size !== 4) bad.push(`MCQ ${t.id}-${i} options`);
      if (!q.run) return;
      const r = run('import java.util.*;\npublic class Main { public static void main(String[] args) throws Exception {\n' + q.c + '\n} }', ['']);
      const got = r.compile || r.err[0] || r.out[0].replace(/\n/g, ' ');
      if (got !== q.o[0]) bad.push(`MCQ ${t.id}-${i}: says ${q.o[0]}, Java says ${got}`);
    });
  });
}
if (bad.length) { console.error('\nPROBLEMS\n' + bad.join('\n')); process.exit(1); }
if (!only.length) {
  fs.writeFileSync(__dirname + '/../topics/steps.js', '// Built by tools/build.js. Do not edit by hand; the source is tools/steps-1.js to steps-3.js.\nwindow.STAGES = ' + JSON.stringify(stages.slice(0, stages1), null, 1) + ';\nwindow.STEPS = ' + JSON.stringify(steps.slice(0, path1), null, 1)
    + ';\n// The four TestPad assignments, as exam questions.\nwindow.EXAM_SETS = ' + JSON.stringify(stages.slice(stages1), null, 1) + ';\nwindow.EXAM = ' + JSON.stringify(steps.slice(path1), null, 1) + ';\n'
    + '// The harness that runs all test cases in one go (tools/harness.java).\nwindow.HARNESS = ' + JSON.stringify(harness) + ';\n');
  console.log('\nwrote', path1, 'steps,', steps.length - path1, 'exam questions,', window.MCQ.reduce((a, t) => a + t.questions.length, 0), 'MCQs');
}
