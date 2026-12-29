// node tools/review.cjs > docs/instructor-review.csv
// Regenerate the blank template only. Keep completed reviews in separate files.
'use strict';
global.window = global;
for (const file of ['histology', 'limbs', 'neuro', 'charts']) require('../site/' + file + '.js');

const chapters = [
  'Histology',
  'Bones',
  'Muscles',
  'Nerves',
  'CNS',
  'Joints',
  'Embryology',
  'Genetics',
  'Special senses',
];
const topics = [...histology, ...limbs, ...neuro, ...charts].sort((a, b) => a.ch - b.ch);

function cite(key) {
  const [doc, page] = key.split('-').map(Number);
  const source = doc === 0 ? 'OSPE Charts' : doc < 8 ? 'Compiled ' + doc : 'M1 Charts AT-' + (doc - 7);
  return source + ' p. ' + page;
}

function cell(text) {
  // Spreadsheet programs may interpret even quoted fields as formulas.
  if (/^\s*[=+@-]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}

const rows = [
  [
    'Chapter',
    'Topic',
    'Item',
    'Prompt',
    'Proposed answer',
    'PDF pages',
    'Check',
    'Status',
    'Correction and source',
    'Reviewer',
    'Date',
  ],
];
for (const topic of topics) {
  const pages = new Set();
  for (const key of topic.pages) {
    pages.add(key);
    if (key.startsWith('0-') && atPages[key.slice(2)]) {
      for (const alternate of atPages[key.slice(2)].split(' ')) pages.add(alternate);
    }
  }
  const sources = [...pages].map(cite).join(' / ');
  function add(item, prompt, answer, check = '') {
    rows.push([chapters[topic.ch], topic.name, item, prompt, answer, sources, check, 'Pending', '', '', '']);
  }
  if (topic.ch === 0) {
    add('Identification', 'Identify this slide.', topic.name, 'Check the unlabelled field.');
  } else if (topic.blind || topic.specimen) {
    add(
      'Identification',
      'Identify the specimen or chart.',
      topic.name,
      'Check ' + cite(topic.blind || topic.pages[0]),
    );
  }
  topic.qa.forEach(([prompt, points], i) => {
    const marked = points.some((point) => /^A [·—] /.test(point));
    const check = marked
      ? topic.reviewNote || 'Compare A–D with the printed chart.'
      : topic.studyOnly
        ? 'Study only. Source lists the name only.'
        : '';
    add('Study points ' + (i + 1), prompt, points.join(' | '), check);
  });
  topic.viva.forEach(([prompt, answer], i) => add('Viva ' + (i + 1), prompt, answer));
}

// UTF-8 signature for spreadsheet programs that otherwise misread anatomical symbols.
process.stdout.write('\uFEFF' + rows.map((row) => row.map(cell).join(',')).join('\n') + '\n');
