const fs = require('fs');

// Fix ListeningPage.tsx
let lp = fs.readFileSync('E:\\opencode work\\菜500\\src\\pages\\ListeningPage.tsx', 'utf8');

// Get exact chars from the garbled strings
const lpLines = lp.split('\n');
const l174 = lpLines[173]; // Header title
const l186 = lpLines[185]; // subtitle

// Extract garbled title
const l174Match = l174.match(/title="([^"]+)"/);
const l186Match = l186.match(/}>([^{]+)</);

console.log('Listening L174 garbled:', JSON.stringify(l174Match ? l174Match[1] : 'NOT FOUND'));
console.log('Listening L186 garbled:', JSON.stringify(l186Match ? l186Match[1] : 'NOT FOUND'));

if (l174Match) {
  lp = lp.replace(l174Match[1], '听力训练');
}
if (l186Match) {
  lp = lp.replace(l186Match[1], '听力练习 · ');
}

fs.writeFileSync('E:\\opencode work\\菜500\\src\\pages\\ListeningPage.tsx', lp, 'utf8');
console.log('ListeningPage done');

// Fix ReadingCompPage.tsx
let rp = fs.readFileSync('E:\\opencode work\\菜500\\src\\pages\\ReadingCompPage.tsx', 'utf8');

const rpLines = rp.split('\n');
const r295 = rpLines[294]; // Header title
const r303 = rpLines[302]; // subtitle

const r295Match = r295.match(/title="([^"]+)"/);
const r303Match = r303.match(/}>([^{]+)</);

console.log('Reading L295 garbled:', JSON.stringify(r295Match ? r295Match[1] : 'NOT FOUND'));
console.log('Reading L303 garbled:', JSON.stringify(r303Match ? r303Match[1] : 'NOT FOUND'));

if (r295Match) {
  rp = rp.replace(r295Match[1], '阅读理解');
}
if (r303Match) {
  rp = rp.replace(r303Match[1], '阅读理解 · ');
}

fs.writeFileSync('E:\\opencode work\\菜500\\src\\pages\\ReadingCompPage.tsx', rp, 'utf8');
console.log('ReadingCompPage done');

// Verify SearchPage
let sp = fs.readFileSync('E:\\opencode work\\菜500\\src\\pages\\SearchPage.tsx', 'utf8');
const spLines = sp.split('\n');
console.log('Search L357:', JSON.stringify(spLines[356].trim()));
