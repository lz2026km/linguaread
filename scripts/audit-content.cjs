/**
 * Content quality audit (read-only).
 * ------------------------------------------------------------------
 * Loads the aggregated runtime data through a TypeScript require hook and
 * reports, per domain: entry count, duplicate ids, banned template phrases,
 * literal placeholders, MCQ answer-index distribution and invalid answer keys.
 *
 * Usage: node scripts/audit-content.cjs [--strict]
 *   --strict  exit with code 1 when any domain reports a defect.
 *
 * This is a developer tool; it is not part of the app bundle.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const ts = require(path.join(root, 'node_modules', 'typescript'));

require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
      allowJs: true,
    },
    fileName: filename,
  }).outputText;
  module._compile(output, filename);
};

const Module = require('module');
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (request.startsWith('@/')) request = path.join(root, 'src', request.slice(2));
  return originalResolve.call(this, request, parent, isMain, options);
};

const dataDir = path.join(root, 'src', 'data') + path.sep;
const load = (file) => {
  try { return require(dataDir + file); } catch (error) { return { __error: error.message }; }
};

const BANNED = [
  'The teacher explained the word',
  'The original sentence is',
  'relates to the idea of',
  'the only option that fits the meaning and the context given here',
  'a concept that people commonly meet',
  'especially when someone makes a deliberate choice',
  'describes the way an action happens, namely',
  '指在具体情境中出现的相关概念或行为',
  'The correct option is ""',
];

function largestArray(mod) {
  if (!mod || mod.__error) return [];
  return Object.values(mod).filter(Array.isArray).sort((a, b) => b.length - a.length)[0] || [];
}

function audit(label, entries) {
  if (!Array.isArray(entries) || entries.length === 0) {
    console.log(`${label.padEnd(16)} n/a`);
    return { defects: 0 };
  }
  const serialized = JSON.stringify(entries);
  const banned = BANNED
    .map((phrase) => [phrase.slice(0, 32), serialized.split(phrase).length - 1])
    .filter(([, n]) => n > 0);
  const placeholders = (serialized.match(/\bundefined\b/g) || []).length;
  const ids = entries.map((e) => e && (e.id || e.word || e.phrase || e.title)).filter(Boolean);
  const duplicateIds = ids.length - new Set(ids).size;
  const mcq = entries.filter((e) => e && typeof e.correctAnswer === 'number' && Array.isArray(e.options) && e.options.length === 4);
  const byIndex = [0, 1, 2, 3].map((i) => mcq.filter((e) => e.correctAnswer === i).length);
  const invalidKeys = entries.filter((e) => e && typeof e.correctAnswer === 'number' && Array.isArray(e.options) && e.options.length > 0 && e.correctAnswer >= e.options.length).length;
  const pct = (n) => (mcq.length ? ((100 * n) / mcq.length).toFixed(1) + '%' : '-');
  const defects = banned.length + placeholders + duplicateIds + invalidKeys;
  console.log(
    `${label.padEnd(16)} n=${String(entries.length).padEnd(6)} dupIds=${duplicateIds} banned=${banned.length} placeholder=${placeholders} answerIdx=${mcq.length ? byIndex.map(pct).join('/') : '-'} invalidKeys=${invalidKeys}`,
  );
  for (const [phrase, n] of banned) console.log(`  banned x${n}: ${phrase}`);
  return { defects };
}

const domains = [
  ['articles', 'articles.ts'],
  ['reading', 'reading/readingComprehensions.ts'],
  ['listening', 'listening/listeningLessons.ts'],
  ['grammar', 'grammar.ts'],
  ['exams', 'exams.ts'],
  ['mega-exams-2', 'mega-exams-2.ts'],
  ['courses', 'courses.ts'],
  ['blog', 'blog/posts.ts'],
  ['idioms', 'idioms/index.ts'],
  ['collocations', 'collocations.ts'],
  ['frames', 'mega-sentence-frames.ts'],
  ['writing-prompts', 'mega-writing-prompts.ts'],
  ['writing-samples', 'mega-writing-samples.ts'],
  ['speaking-scores', 'mega-speaking-scores.ts'],
  ['oral', 'oral/index.ts'],
  ['podcasts', 'podcasts/index.ts'],
  ['picture-dict', 'mega-picture-dictionary.ts'],
];

let totalDefects = 0;
for (const [label, file] of domains) {
  const mod = load(file);
  if (mod.__error) { console.log(`${label.padEnd(16)} LOAD ERROR ${mod.__error.slice(0, 70)}`); totalDefects++; continue; }
  totalDefects += audit(label, largestArray(mod)).defects;
}

console.log(`\nTOTAL DEFECTS: ${totalDefects}`);
if (process.argv.includes('--strict') && totalDefects > 0) process.exit(1);
