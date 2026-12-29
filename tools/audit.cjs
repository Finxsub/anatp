// Run with Node, optionally passing a different render directory.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const site = path.resolve(__dirname, '../site');
const pack = process.argv[2] || path.join(site, 'college');

global.window = global;
for (const name of ['config', 'rotations', 'limbs', 'neuro', 'histology', 'charts', 'references', 'selection', 'pairs', 'plates', 'photos']) {
  require(path.join(site, name + '.js'));
}

const topics = [...histology, ...limbs, ...neuro, ...charts];
const pages = new Set();
counts.forEach((count, book) => {
  for (let page = 1; page <= count; page++) pages.add(book + '-' + page);
});
assert.equal(pages.size, 227);
for (const [key, turns] of Object.entries(chartTurns)) {
  assert(pages.has(key) && [-1, 1, 2].includes(turns), key);
}
for (const [chart, alternates] of Object.entries(atPages)) {
  assert(pages.has('0-' + chart), chart);
  for (const key of alternates.split(' ')) assert(pages.has(key), key);
}

for (const image of references) {
  assert(fs.existsSync(path.join(site, image.src)), image.src);
  assert(image.url.startsWith('https://') && image.source);
}
for (const t of topics) {
  assert(t.pages.length && t.qa.length && t.viva.length >= 2, t.name);
  for (const key of t.pages) assert(pages.has(key), t.name + ' ' + key);
  if (t.blind) assert(pages.has(t.blind), t.name);
  if (t.studyOnly) assert(!t.blind && !t.specimen, t.name);
  for (const [q, a] of t.qa) assert(q && Array.isArray(a) && a.length && a.every(Boolean), t.name);
  for (const [q, a] of t.viva) assert(q && a, t.name);
}
assert.equal(new Set(topics.map((t) => t.ch)).size, 9);
assert.equal(new Set(topics.map((t) => t.name)).size, topics.length);

const fields = histology.map((t) => 's' + t.field);
const specimens = topics.filter((t) => t.specimen).map((t) => t.specimen);
const files = [...pages, ...fields, ...specimens];
assert.equal(new Set(files).size, files.length);
for (const key of files) assert(fs.statSync(path.join(pack, key + '.jpg')).size > 512, key);
console.log(
  topics.length,
  'topics,',
  topics.flatMap((t) => t.viva).length,
  'viva questions,',
  references.length,
  'references,',
  pages.size,
  'pages,',
  fields.length,
  'fields,',
  specimens.length,
  'specimens,',
  Object.keys(chartTurns).length,
  'rotations',
);

// Gallery assignments are keyed by the unmodified topic names.
const allNames = topics.map(t => t.name).sort();
assert.equal(allNames.length, 152);
assert.deepEqual(Object.keys(imageSelection).sort(), allNames);
for (const name of [...Object.keys(photos), ...Object.keys(chartPairs)]) assert(allNames.includes(name), name);
const limbNames = topics.filter(t => t.ch === 1 || t.ch === 2).map(t => t.name).sort();
assert.deepEqual(Object.keys(plates).sort(), limbNames);
for (const name of limbNames) assert(photos[name], name);
for (const im of [...Object.values(photos), ...Object.values(plates)]) {
  assert(im.url.startsWith('https://') && im.source);
  assert(fs.statSync(path.join(site, im.src)).size > 512, im.src);
}
for (const [name, item] of Object.entries(imageSelection)) {
  if (item.page) {
    assert(pages.has(item.page), name);
    assert(fs.existsSync(path.join(site, item.first)), item.first);
  }
  for (const id of item.refs) assert(references.some(im => im.src === 'refs/' + id + '.webp'), name + ' ' + id);
}
console.log(limbNames.length, 'bone and muscle plates,', Object.keys(photos).length, 'topics with specimen photos');
