const $ = (s) => document.querySelector(s);
const icon = (name, size = 19) =>
  `<svg class="i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const chapters = [
  ['Histology', 'microscope', 16, 'Epithelium', 'Connective tissue', 'Muscle', 'CNS'],
  ['Bones', 'bone', 12, 'Upper limb', 'Lower limb', 'Axial skeleton'],
  ['Muscles', 'biceps-flexed', 12, 'Upper limb', 'Lower limb', 'Head & neck or abdomen'],
  ['Nerves', 'waypoints', 12, 'Upper limb', 'Lower limb', 'Head & neck'],
  ['CNS', 'brain', 8, 'Brain', 'Spinal cord or meninges'],
  ['Joints', 'link-2', 4, 'Joint identification'],
  ['Embryology', 'baby', 4, 'Embryology chart'],
  ['Genetics', 'dna', 4, 'Genetics station'],
  ['Special senses', 'eye', 4, 'Special sense station'],
];
const tabs = [
  ['Atlas', 'layers-3'],
  ['Compare', 'columns-2'],
  ['Practice', 'scan-line'],
  ['Viva', 'mic'],
  ['Saved', 'bookmark'],
  ['Progress', 'chart-no-axes-column'],
];
const main = $('main'),
  modal = $('dialog');
const btn = (label, action, symbol, primary = false) =>
  `<button class="btn ${primary ? 'primary' : ''}" onclick="${action}">${symbol ? icon(symbol, 17) : ''}${label}</button>`;
const smallBtn = (symbol, label, action, on = false) =>
  `<button class="icon ${on ? 'on' : ''}" aria-label="${label}" title="${label}" onclick="${action}">${icon(symbol, 18)}</button>`;
$('#mark').innerHTML = Array.from(
  { length: 9 },
  (_, i) =>
    `<ellipse rx="9.3" ry="20" transform="rotate(${i * 20})" stroke="currentColor" stroke-width="1.28" fill="none"/>`,
).join('');
$('.search').insertAdjacentHTML('afterbegin', icon('search', 17));
$('#menu').innerHTML = icon('menu', 22);
function rail() {
  return `<div class="rail"><div class="split kicker"><span>Chapters</span><span>Marks</span></div>
    ${chapters.map(([title, symbol, n], i) => `<button class="chapter ${state.ch === i ? 'active' : ''}" onclick="chapter(${i})">${icon(symbol)}${title}<b>${n}</b></button>`).join('')}
    <div class="exam"><button onclick="breakdown()">
    <span class="split"><strong>Exam breakdown</strong>${icon('arrow-up-right', 16)}</span>
    <span class="line"><i style="flex:76;--c:var(--accent)"></i><i style="flex:20;--c:#b09af5"></i><i style="flex:4;--c:#f7bc74"></i></span>
    ${[
      ['OSPE', 76, 'var(--accent)'],
      ['Viva', 20, '#b09af5'],
      ['Record', 4, '#f7bc74'],
    ]
      .map(([name, n, color]) => `<span class="legend"><i style="--c:${color}"></i>${name}<b>${n}</b></span>`)
      .join('')}</button></div></div>`;
}
function popup(title, content, mode = '') {
  modal.className = mode;
  modal.innerHTML = `<div class="split dialogHead"><h3>${title}</h3>${smallBtn('x', 'Close', 'modal.close()')}</div>${content}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
modal.addEventListener('click', (e) => {
  const b = modal.getBoundingClientRect();
  if (
    e.target === modal &&
    (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
  )
    modal.close();
});
function drawer() {
  popup('Anatomy', rail());
}
function breakdown() {
  popup(
    'Exam breakdown',
    `<div class="pad"><div class="kicker">100 marks ÷ 4</div><h2>25 final marks</h2>
    <div class="split record">OSPE · 19 stations × 4 <b>76</b></div><div class="split record">Viva <b>20</b></div>
    <div class="split record">Histology record <b>4</b></div>
    <div class="rule"></div><h3>Start with 52 of 76 OSPE marks</h3>
    <ul><li>Histology · one slide from each of four groups.</li><li>Bones, muscles and nerves · three stations each.</li></ul>
    ${sourceSheet()}</div>`,
  );
}
function sourceSheet() {
  return `<div class="source">${icon('file-text', 15)} Anatomy OSPE compiled-1 · pp. 1–2</div>`;
}
const topics = [...histology, ...limbs, ...neuro, ...charts].sort((a, b) => a.ch - b.ch);
const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const media = (path) => (window.getMedia ? getMedia(path) : path);
const colors = ['#f3a0c3', '#b7a1fb', '#fdac81', '#83b8ff', '#88daba', '#edd284'];
const byChapter = (ch) => topics.filter((t) => t.ch === ch);
const groups = (ch) => [...new Set(byChapter(ch).map((t) => t.group))];
function cite(key) {
  const [n, p] = key.split('-').map(Number);
  return (n === 0 ? 'OSPE Charts' : n < 8 ? 'Compiled ' + n : 'M1 Charts AT-' + (n - 7)) + ' · p. ' + p;
}
function college(key, role = '') {
  const page = key.replace(/^clean-/, '');
  const clean = key !== page;
  return {
    group: 'College',
    // The extracted cord chart is already upright, unlike the full AT-3 page.
    quarterTurns: key === 'clean-10-3' ? 0 : chartTurns[page] || 0,
    src: (clean ? 'college-clean/' : 'college/') + page + '.jpg',
    caption: role ? role + ' · ' + cite(page) : cite(page),
    source: clean ? 'College · pen layer removed' : 'College material',
  };
}

const referenceByPath = new Map(references.map((im) => [im.src, im]));
function gallery(t, crop) {
  const { first, page, caption, refs = [], omit = [] } = imageSelection[t.name] || {};
  const collegeImages = crop ? [crop] : [];
  if (page) {
    collegeImages.push({
      group: 'College', src: first, caption: caption || t.name, source: 'College · ' + cite(page),
    });
  }

  // Keep question and answer scans together, including alternate chart versions.
  const roles = new Map();
  const pairs = chartPairs[t.name] || [];
  pairs.forEach(([question, answer], i) => {
    const suffix = pairs.length > 1 ? ' ' + (i + 1) : '';
    roles.set(question, 'Question' + suffix);
    roles.set(answer, 'Answer' + suffix);
  });
  const lead = /^\d+-\d+$/.test(first) ? first : page;
  for (const key of new Set([lead, ...roles.keys(), ...t.pages])) {
    if (!key || omit.includes(key)) continue;
    const role = first?.startsWith('refs/') && key === t.pages[0] ? 'Notes' : roles.get(key);
    collegeImages.push(college(key, role));
  }

  // Study references are chosen by topic, never inferred from a shared word.
  const external = [
    window.plates?.[t.name],
    window.photos?.[t.name],
    ...refs.map((id) => referenceByPath.get('refs/' + id + '.webp')),
  ].filter(Boolean).map((im) => ({
    src: im.src,
    caption: im.caption,
    url: im.url,
    kind: im.kind,
    group: 'External',
    source: 'External · ' + im.source,
  }));
  return [...collegeImages, ...external];
}
for (const [id, t] of topics.entries()) {
  t.id = id;
  t.pages = [
    ...new Set(
      t.pages.flatMap((k) => [
        k,
        ...(k.startsWith('0-') && atPages[k.slice(2)] ? atPages[k.slice(2)].split(' ') : []),
      ]),
    ),
  ];
  const cropId = t.ch === 0 ? 's' + t.field : t.specimen;
  const crop = cropId ? {
    group: 'College',
    src: 'college/' + cropId + '.jpg',
    caption: t.name,
    source: 'College · ' + cite(t.pages[0]),
  } : null;
  t.exam = crop || (t.blind ? college(t.blind) : null);
  t.images = gallery(t, crop);
  t.cover = t.images[0];
  t.testable = !t.studyOnly;
}
const key = 'subash.anatomy.v3';
let stored;
try {
  stored = JSON.parse(localStorage.getItem(key));
} catch {}
const state = {
  ch: 0,
  group: '',
  tab: 0,
  detail: null,
  hidden: false,
  scroll: {},
  saved: [],
  seen: [],
  notes: {},
  grade: {},
  pair: [0, 4],
  viva: 0,
  q: 0,
  answer: false,
  run: null,
  record: false,
  ...stored,
};

// Restore valid progress even when an old selection no longer exists.
const validId = (id) => Number.isInteger(id) && !!topics[id];
for (const name of ['saved', 'seen']) {
  state[name] = Array.isArray(state[name]) ? [...new Set(state[name].filter(validId))] : [];
}
for (const name of ['notes', 'grade', 'scroll', 'drafts', 'pageByBook']) {
  if (!state[name] || typeof state[name] !== 'object' || Array.isArray(state[name])) state[name] = {};
}
if (!Number.isInteger(state.tab) || !tabs[state.tab]) state.tab = 0;
if (!Number.isInteger(state.ch) || !chapters[state.ch]) state.ch = 0;
if (!validId(state.detail) || topics[state.detail].ch !== state.ch) state.detail = null;
if (!groups(state.ch).includes(state.group) || (state.detail != null && topics[state.detail].group !== state.group))
  state.group = '';
if (!Number.isInteger(state.book) || !counts[state.book - 1]) state.book = null;
if (!validId(state.viva)) state.viva = 0;
if (!Number.isInteger(state.q) || !topics[state.viva].viva[state.q]) state.q = 0;
if (!Array.isArray(state.pair) || state.pair.length !== 2 || !state.pair.every(validId) || state.pair[0] === state.pair[1])
  state.pair = [0, 4];
const run = state.run;
if (run && (!Array.isArray(run.queue) || !run.queue.every(id => validId(id) && topics[id].testable)
  || !Number.isInteger(run.n) || run.n < 0 || run.n > run.queue.length)) state.run = null;

function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    document.title = 'Session only · Anatomy';
  }
}
let viewers = [];
function viewer(id, images, options = {}, slot = viewers.length) {
  if (!images.length) return;
  const host = $('#' + id);
  const scrollPanel = host.closest('.study, .station, .twins > div')?.querySelector(':scope > .box');
  const mount = mountViewer(
    host,
    images.map((im) => ({ ...im, src: media(im.src) })),
    { ...options, scrollPanel },
  );
  viewers[slot] = mount;
}
function header(text, label, tools = '') {
  return `<div class="screenTitle split wrap"><div><div class="kicker">${esc(label)}</div><h1>${esc(text)}</h1></div>${tools}</div>`;
}
const bookmark = (i) =>
  smallBtn(
    'bookmark',
    state.saved.includes(i) ? 'Unsave' : 'Save topic',
    `toggleSaved(${i},this)`,
    state.saved.includes(i),
  );
function toggleSaved(i, el) {
  state.saved = state.saved.includes(i) ? state.saved.filter((j) => j !== i) : [i, ...state.saved];
  persist();
  el.outerHTML = bookmark(i);
  if (state.tab === 4) render(false);
}
function tags(t) {
  return `<small class="group" style="--color:${colors[groups(t.ch).indexOf(t.group) % 6]}">${esc(t.group)}</small>`;
}
function card(t) {
  const hidden = state.tab === 0 && state.hidden;
  const cover = hidden ? t.exam : t.cover;
  const count = hidden ? 1 : t.images.filter((im) => im.group === cover?.group).length;
  const tilt = cover?.quarterTurns ? 'rotate(' + 90 * cover.quarterTurns + 'deg)' : 'none';
  return `<article class="tile"><button onclick="inspect(${t.id})">
 <span class="photo ${t.ch === 0 ? '' : 'art'}" style="--scale:1;--y:50%">
 ${!cover ? icon(chapters[t.ch][1], 50) : `<img loading="lazy" class="${cover.quarterTurns % 2 ? 'turned' : ''}" style="transform:${tilt}" src="${media(cover.src)}" alt="">`}
 ${cover ? `<span class="stack">${cover.group}${count > 1 ? icon('layers-2', 13) + count : ''}</span>` : ''}
 ${state.grade[t.id] ? `<span class="rated">${icon(state.grade[t.id] === 'again' ? 'rotate-ccw' : 'check', 13)}</span>` : ''}</span>
 <span class="caption"><strong>${hidden ? 'Topic ' + (t.id + 1) : esc(t.name)}</strong>${hidden ? '<small>Reveal</small>' : tags(t)}</span></button>${bookmark(t.id)}</article>`;
}
function grid(items) {
  return '<div class="grid">' + items.map(card).join('') + '</div>';
}
const selected = () => byChapter(state.ch).filter((t) => !state.group || state.group === t.group);
function chapter(i) {
  go({ ch: i, group: '', tab: 0, detail: null }, true);
}
function filterGroup(i) {
  state.group = groups(state.ch)[i] || '';
  rememberLocation();
  persist();
  document
    .querySelectorAll('.filters .chips button')
    .forEach((el, j) => el.classList.toggle('active', j === i + 1));
  $('.grid').outerHTML = grid(selected());
}
function toggleNames(el) {
  state.hidden = !state.hidden;
  persist();
  el.setAttribute('aria-pressed', state.hidden);
  $('.grid').outerHTML = grid(selected());
}
function atlas() {
  const ch = state.ch,
    [name, symbol, marks] = chapters[ch];
  const hero = ch === 0 ? '<div class="scope"></div>' : `<div class="chapterArt">${icon(symbol, 178)}</div>`;
  main.innerHTML = `<section class="hero">
    <div class="blueprint"><svg viewBox="0 0 640 240" fill="none" stroke="currentColor" stroke-width=".8" opacity=".42">
    <circle cx="372" cy="120" r="208" opacity=".55"/><circle cx="372" cy="120" r="217" stroke-dasharray="1 5" stroke-width="4"/>
    <path d="M30 167H152L214 105M489 139L554 82H611M112 45h12m-6-6v12m430 144h12m-6-6v12M60 87h10m-5-5v10"/>
    <circle cx="30" cy="167" r="3" fill="currentColor"/><circle cx="611" cy="82" r="3" fill="currentColor"/>
    </svg></div>${hero}
 <div><div class="row kicker">Chapter 0${ch + 1}</div><h1>${name}</h1>
 <div class="facts">${icon('layers-2', 17)}${marks / 4} station${marks > 4 ? 's' : ''}<i></i>${icon('chart-pie', 17)}${marks} marks<i></i>${byChapter(ch).length} topics</div>
 <div class="tools">${btn('Practice set', 'start(selected())', 'play', true)}${btn('Compare', 'compareGroup()', 'columns-2')}</div></div></section>
 <div class="filters"><div class="chips">${['All', ...groups(ch)].map((s, i) => `<button class="${state.group === (i ? s : '') ? 'active' : ''}" onclick="filterGroup(${i - 1})">${esc(s)}</button>`).join('')}</div>
 <button class="toggle" aria-pressed="${state.hidden}" onclick="toggleNames(this)">Hide names<i></i></button></div>
 ${grid(selected())}`;
}
function inspect(i) {
  const t = topics[i];
  if (!state.seen.includes(i)) state.seen.push(i);
  go(
    {
      ch: t.ch,
      tab: 0,
      detail: i,
      group: state.ch === t.ch && (!state.group || t.group === state.group) ? state.group : '',
    },
    true,
  );
}
function pageLinks(t) {
  // A focused figure may come from another document, e.g. a muscle attachment.
  const pages = new Set([imageSelection[t.name]?.page, ...t.pages].filter(Boolean));
  return `<div class="source citations">${icon('file-text', 15)}${[...pages].map(key => {
    const [doc, page] = key.split('-').map(Number);
    return `<button onclick="openPage(${doc + 1}, ${page})">${cite(key)}</button>`;
  }).join('')}</div>`;
}

function detail() {
  const t = topics[state.detail],
    id = t.id;
  const list = selected(),
    at = list.indexOf(t);
  main.innerHTML = `<div class="split backline"><button onclick="go({detail:null})">${icon('arrow-left', 17)} ${chapters[t.ch][0]}</button>
 <span class="row">${smallBtn('chevron-left', 'Previous topic', 'inspect(' + list.at(at - 1).id + ')')} ${at + 1} / ${list.length} ${smallBtn('chevron-right', 'Next topic', 'inspect(' + list[(at + 1) % list.length].id + ')')}</span></div>
 ${header(t.name, t.group, `<div class="row wrap">${bookmark(id)}${btn('Compare', 'compareGroup(' + id + ')', 'columns-2')}${btn('Viva', 'ask(' + id + ')', 'mic')}${t.testable ? btn('Practice', 'start([topics[' + id + ']])', 'play', true) : ''}</div>`)}
 <div class="study"><div id="primary" class="sticky"></div>
 <section class="box study-notes"><div class="split"><div class="kicker">${t.studyOnly ? 'Study only' : 'Key points'}</div>
 <button class="toggle" aria-pressed="${!!state.recall}" onclick="toggleRecall(this)">Recall mode<i></i></button></div>
 <div id="study-answers">${answers(t, state.recall)}</div>
 ${pageLinks(t)}
 <div class="rule"></div><label for="note">My notes</label><textarea id="note" placeholder="Add a memory cue…" oninput="state.notes[${id}]=this.value;persist()"></textarea></section></div>`;
  $('#note').value = state.notes[id] ?? '';
  viewer('primary', t.images);
}

function reviewNote(t) {
  return t.reviewNote ? '<p class="review-note">' + esc(t.reviewNote) + '</p>' : '';
}
function toggleRecall(button) {
  state.recall = !state.recall;
  button.setAttribute('aria-pressed', state.recall);
  $('#study-answers').innerHTML = answers(topics[state.detail], state.recall);
  persist();
}
function answers(t, recall = false) {
  return (
    reviewNote(t) +
    t.qa
      .map(
        ([q, a]) =>
          recall
            ? `<details class="recall-prompt"><summary>${esc(q)}</summary><ul>${a.map((s) => '<li>' + esc(s) + '</li>').join('')}</ul></details>`
            : `<div class="prompt">${esc(q)}</div><ul>${a.map((s) => '<li>' + esc(s) + '</li>').join('')}</ul>`,
      )
      .join('')
  );
}
function picker(id, fn, except = -1) {
  return `<select aria-label="Select topic" onchange="${fn}">${chapters
    .map(
      ([name], c) =>
        `<optgroup label="${name}">${byChapter(c)
          .map(
            (t) =>
              `<option value="${t.id}" ${id === t.id ? 'selected' : ''} ${except === t.id ? 'disabled' : ''}>${esc(t.name)}</option>`,
          )
          .join('')}</optgroup>`,
    )
    .join('')}</select>`;
}
function compareGroup(i = selected()[0].id) {
  const t = topics[i];
  const second =
    byChapter(t.ch).find((x) => x.group === t.group && x !== t) ||
    byChapter(t.ch).find((x) => x !== t) ||
    topics[0];
  go({ tab: 1, pair: [i, second.id] }, true);
}
function comparisonPane(k) {
  const t = topics[state.pair[k]];
  return `${picker(t.id, 'changeComparison(' + k + ', +this.value)', state.pair[1 - k])}
    <div id="view${k}"></div><div class="box"><div class="split">${tags(t)}${bookmark(t.id)}</div><h3>${esc(t.name)}</h3>${answers(t)}</div>`;
}
function changeComparison(k, id) {
  // Replace only this viewer so the other pane keeps its source, image and zoom.
  state.pair[k] = id;
  const pane = $('#view' + k).parentElement;
  viewers[k].destroy();
  pane.innerHTML = comparisonPane(k);
  viewer('view' + k, topics[id].images, {}, k);
  for (const option of $('#view' + (1 - k)).parentElement.querySelectorAll(':scope > select option'))
    option.disabled = +option.value === id;
  pane.querySelector(':scope > select').focus({ preventScroll: true });
  rememberLocation();
  persist();
}
function compare() {
  main.innerHTML =
    header(
      'Compare',
      'Across chapters',
      btn('Swap', 'go({pair:state.pair.slice().reverse()})', 'arrow-left-right'),
    ) +
    `<div class="pair twins"><div>${comparisonPane(0)}</div><div>${comparisonPane(1)}</div></div>`;
  state.pair.forEach((id, k) => viewer('view' + k, topics[id].images));
}
function saved() {
  const list = state.saved.map((i) => topics[i]);
  main.innerHTML =
    header(
      'Saved',
      'Your library',
      list.length ? btn('Practice saved', 'start(state.saved.map(i=>topics[i]))', 'play', true) : '',
    ) +
    (list.length
      ? grid(list)
      : `<div class="box"><h2>Keep topics here</h2><p class="muted">Tap the bookmark on a topic to save it.</p><div class="tools">${btn('Browse atlas', 'go({tab:0,detail:null})', 'layers-3')}</div></div>`);
}
function searchSlides() {
  popup(
    'Search topics',
    '<div class="pad"><input type="search" placeholder="Topic, chapter or question…" aria-label="Search topics"><div id="results"></div></div>',
  );
  const el = $('dialog input');
  el.oninput = () => {
    const q = el.value.trim().toLowerCase();
    $('#results').innerHTML =
      topics
        .filter((t) =>
          [t.name, t.group, chapters[t.ch][0], ...t.qa.flat(2), ...t.viva.flat()].join(' ').toLowerCase().includes(q),
        )
        .sort((x, y) => Number(y.name.toLowerCase().includes(q)) - Number(x.name.toLowerCase().includes(q)))
        .map(
          (t) =>
            `<button class="mini" onclick="inspect(${t.id})">${icon(chapters[t.ch][1])}${esc(t.name)}<span>${icon('chevron-right', 15)}</span></button>`,
        )
        .join('') || '<p class="record">No matches</p>';
  };
  el.oninput();
  el.focus();
}

// One topic from each station on the marks sheet. Alternate regions share a station.
function stations() {
  const result = [];
  chapters.forEach(([, , m], c) => {
    const slots = Array.from({ length: m / 4 }, () => []);
    byChapter(c)
      .filter((t) => t.testable && t.group !== 'Extras')
      .forEach((t) => {
        const index = Math.min(groups(c).indexOf(t.group), slots.length - 1);
        slots[index].push(t);
      });
    result.push(...slots);
  });
  return result;
}
function startExam() {
  const slots = stations();
  if (slots.some((s) => !s.length))
    return popup(
      'College edition',
      '<p class="pad">A station has no eligible topics. Check the topic data.</p>',
    );
  start(slots.map((s) => s[Math.floor(Math.random() * s.length)]));
}
const retry = () => topics.filter((t) => state.grade[t.id] === 'again');
function start(list) {
  const queue = list.filter((t) => t.testable).map((t) => t.id);
  if (!queue.length)
    return popup('Study set', '<div class="pad">No eligible college stations in this selection.</div>');
  go({ tab: 2, run: { queue, n: 0, shown: false } }, true);
}
function prompts(t) {
  if (t.ch === 0) return ['Identify this slide.', 'Finding 1', 'Finding 2', 'Finding 3'];
  const questions = t.qa.map(([q]) => q);
  if (t.exam) questions.unshift('Identify the specimen or chart.');
  return questions;
}
function questions(t) {
  return prompts(t)
    .map(
      (question, n) =>
        `<label>${esc(question)}<textarea aria-label="${esc(question)}" rows="${t.ch === 0 ? 1 : 2}" oninput="saveDraft(${t.id},${n},this.value)" placeholder="Your answer"></textarea></label>`,
    )
    .join('');
}
function saveDraft(id, n, value) {
  if (!Array.isArray(state.drafts[id])) state.drafts[id] = [];
  state.drafts[id][n] = value;
  persist();
}
function examTools() {
  return `<div class="tools">${btn('19 stations', 'startExam()', 'scan-line', true)}${btn('This chapter', 'start(byChapter(state.ch))', 'layers-3')}${retry().length ? btn('Retry ' + retry().length, 'start(retry())', 'rotate-ccw') : ''}</div>`;
}
function practice() {
  const run = state.run;
  if (!run || run.n === run.queue.length) {
    main.innerHTML =
      header('OSPE practice', 'College material only') +
      `<section class="box"><h2>${run ? 'Set complete' : 'Choose your set'}</h2><p class="muted">19 stations × 4 marks · ${chapters[state.ch][0]} selected</p>${examTools()}</section>`;
    return;
  }
  const { n, queue } = run;
  const t = topics[queue[n]];
  main.innerHTML =
    header('OSPE practice', 'College material only', btn('Choose set', 'chooseSet()', 'layers-3')) +
    `<div class="station exam">
 <div class="sticky"><div id="test"></div>
 ${t.exam ? '' : `<div class="box"><div class="kicker">${chapters[t.ch][0]} · Recall</div><h2>${esc(t.name)}</h2><small>${cite(t.pages[0])}</small></div>`}
 <div class="split record"><span>Station ${n + 1} / ${queue.length}</span><div class="row">${n ? smallBtn('chevron-left', 'Previous station', 'step(-1)') : ''}${n + 1 < queue.length ? smallBtn('chevron-right', 'Next station', 'step(1)') : ''}</div></div>
 <div class="barline"><div style="width:${((n + 1) / queue.length) * 100}%"></div></div></div>
 <section class="box" id="model"></section></div>`;
  drawPracticeAnswers(t);
  if (t.exam) viewer('test', [t.exam], { practice: true });
}
function drawPracticeAnswers(t) {
  $('#model').innerHTML = state.run.shown
     ? `<div class="kicker">Model answer</div><h2>${esc(t.name)}</h2>${answers(t)}
 <details open class="response"><summary>Your answers</summary><ol>${prompts(t).map((_, i) => '<li>' + esc(state.drafts[t.id]?.[i] || '—') + '</li>').join('')}</ol></details>
 <div class="tools">${btn('Review again', "rate('again')", 'rotate-ccw')}${btn('Got it', "rate('got')", 'check', true)}</div>
 <div class="source">${cite(t.pages[0])}<button onclick="reveal(false)">Edit answers</button></div>`
     : `<div class="kicker">Your answer</div>${questions(t)}<div class="tools">${btn('Show model answer', 'reveal(true)', 'scan-eye', true)}${btn('Clear', 'clearDraft()', 'rotate-ccw')}</div>`;
  main.querySelectorAll('#model textarea').forEach((field, i) => {
    field.value = state.drafts[t.id]?.[i] ?? '';
  });
}
function clearDraft() {
  delete state.drafts[state.run.queue[state.run.n]];
  document.querySelectorAll('#model textarea').forEach((el) => (el.value = ''));
  persist();
}
function step(by) {
  state.run.n += by;
  state.run.shown = false;
  rememberLocation();
  render();
}
function rate(value) {
  const t = state.run.queue[state.run.n];
  state.grade[t] = value;
  if (!state.seen.includes(t)) state.seen.push(t);
  step(1);
}
function reveal(shown) {
  state.run.shown = shown;
  drawPracticeAnswers(topics[state.run.queue[state.run.n]]);
  rememberLocation();
  persist();
  $('#model').scrollTop = 0;
  if (innerWidth < 756 || innerHeight < 540) $('#model').scrollIntoView({ block: 'start' });
}
function ask(id) {
  go({ tab: 3, viva: id, q: 0, answer: false }, true);
}
function viva() {
  const t = topics[state.viva];
  main.innerHTML =
    header(
      'Viva',
      'Related questions · ' + chapters[t.ch][0],
      `<div class="selector">${picker(t.id, 'ask(+this.value)')}</div>`,
    ) +
    `<div class="study"><div id="oral" class="sticky"></div><div class="box">
 <div class="split"><div class="kicker">Topic · ${esc(t.group)}</div>${bookmark(t.id)}</div>
 <h2>${esc(t.name)}</h2><div id="chain"></div>${reviewNote(t)}<p class="source">Viva prompts are for revision. Check answers with your instructor.</p>${pageLinks(t)}</div></div>`;
  viewer('oral', t.images);
  drawChain(false);
}
function drawChain(scroll = true) {
  const t = topics[state.viva];
  $('#chain').innerHTML =
    t.viva
      .slice(0, state.q + 1)
      .map(
        ([q, a], n) =>
          `<div class="follow"><small>${n ? 'Follow-up ' + n : 'Opening question'}</small><div class="prompt">${esc(q)}</div>${state.answer || n < state.q ? `<p class="accent">${esc(a)}</p>` : ''}</div>`,
      )
      .join('') +
    `<div class="tools">${!state.answer ? btn('Reveal answer', 'state.answer=true;drawChain()', 'mic', true) : state.q < t.viva.length - 1 ? btn('Follow-up', 'state.q++;state.answer=false;drawChain()', 'arrow-right', true) : btn('Next topic', 'ask(' + ((t.id + 1) % topics.length) + ')', 'arrow-right', true)}
 ${btn('Restart', 'state.q=0;state.answer=false;drawChain()', 'rotate-ccw')}</div>`;
  if (scroll) $('#chain .tools').scrollIntoView({ block: 'nearest' });
  rememberLocation();
  persist();
}

// Resolve embedded files on demand so the standalone atlas only decodes the selected PDF.
function downloadSource(name) {
  const link = document.createElement('a');
  link.href = media('sources/' + name);
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
}

function openPage(book, page) {
  state.pageByBook[book] = page;
  go({ tab: 5, book }, true);
}

function browse() {
  const book = state.book || 1;
  const total = counts[book - 1];
  const saved = state.pageByBook[book];
  const initialIndex = Number.isInteger(saved) && saved >= 1 && saved <= total ? saved - 1 : 0;
  main.innerHTML =
    header('College pages', '11 documents · 227 pages', btn('Progress', 'go({book:null})', 'arrow-left')) +
    `<div class="document-tools"><select aria-label="Document" onchange="go({book:+this.value})">${counts.map((n, i) => `<option value="${i + 1}" ${i === book - 1 ? 'selected' : ''}>${cite(i + '-1').split(' · ')[0]} · ${n} pages</option>`).join('')}</select>
 <select class="page-picker" aria-label="Page number" onchange="viewers[0].select(this.selectedIndex)">
 ${Array.from({ length: total }, (_, i) => `<option>Page ${i + 1} of ${total}</option>`).join('')}</select>
 ${window.atlasCompact ? '' : btn('Download PDF', 'downloadSource(documents[' + (book - 1) + '])', 'file-text')}
 ${btn('Review sheet', "downloadSource('instructor-review.csv')", 'file-text')}</div>
 <div id="pages"></div>`;
  viewer(
    'pages',
    Array.from({ length: total }, (_, i) => college(book - 1 + '-' + (i + 1))),
    {
      initialIndex,
      onSelect(index) {
        $('.page-picker').selectedIndex = index;
        state.pageByBook[book] = index + 1;
        persist();
      },
    },
  );
}
function progress() {
  if (state.book) return browse();
  const external = new Set(topics.flatMap((t) => t.images.filter((im) => im.group === 'External').map((im) => im.src)));
  const got = topics.filter((t) => state.grade[t.id] === 'got').length;
  main.innerHTML =
    header('Progress', 'On this device', btn('College pages', 'go({book:2},true)', 'book-open')) +
    `<div class="pair"><div class="box"><div class="kicker">Topics opened</div><div class="count">${state.seen.length} <small>of ${topics.length}</small></div>
 <div class="barline"><div style="width:${(state.seen.length / topics.length) * 100}%"></div></div>
 ${chapters.map(([name, symbol, m], i) => `<button class="split record full" onclick="chapter(${i})"><span class="row">${icon(symbol, 17)}${name}</span><small>${byChapter(i).filter((t) => state.seen.includes(t.id)).length} / ${byChapter(i).length} · ${m} marks</small></button>`).join('')}</div>
 <div><section class="box"><div class="kicker">Self-assessment</div><h2>${got} confident · ${retry().length} to review</h2>${examTools()}
 <div class="rule"></div><div class="kicker">Study priority</div><h2>52 of 76 OSPE marks</h2><p class="muted">Histology, bones, muscles and nerves span 13 stations. Practise one topic per group, then cover the six remaining stations. Viva adds 20 marks.</p>
 <label class="row checkline"><input type="checkbox" ${state.record ? 'checked' : ''} onchange="state.record=this.checked;persist()">Histology record ready · 4 marks</label>
 <div class="rule"></div><div class="kicker">Atlas contents</div><p class="record">9 chapters · ${topics.length} topics · ${topics.reduce((a, t) => a + t.viva.length, 0)} viva prompts</p>
 <p class="record">227 college pages · ${external.size} external study images</p><small>Viva prompts are inferred. Review answers with your instructor.</small></section></div></div>`;
}
function render(top = true) {
  modal.close();
  viewers.forEach((v) => v?.destroy());
  viewers = [];
  $('nav').innerHTML = tabs
    .map(
      ([name, symbol], i) =>
        `<button onclick="navigate(${i})" class="${state.tab === i ? 'active' : ''}">${icon(symbol)}${name}</button>`,
    )
    .join('');
  $('aside').innerHTML = rail();
  const target = [state.detail == null ? atlas : detail, compare, practice, viva, saved, progress][state.tab];
  document.body.classList.toggle('studying',
    target === detail || target === compare || target === viva ||
    (target === practice && state.run?.n < state.run?.queue.length) ||
    (target === progress && !!state.book));
  target();
  persist();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    main.animate(
      [
        { opacity: 0.6, translate: '0 3px' },
        { opacity: 1, translate: '0 0' },
      ],
      { duration: 165, easing: 'ease-out' },
    );
  if (top) scrollTo(0, 0);
}
const loc = () => ({
  ch: state.ch,
  tab: state.tab,
  group: state.group,
  detail: state.detail,
  book: state.book,
  // Store only the active view. Back should never undo notes, grades or bookmarks.
  ...(state.tab === 1 && { pair: state.pair }),
  ...(state.tab === 2 && { run: state.run }),
  ...(state.tab === 3 && { viva: state.viva, q: state.q, answer: state.answer }),
});
function rememberLocation() {
  try {
    history.replaceState(loc(), '');
  } catch {}
}
function scrollKey() {
  if (state.tab === 0) return 'atlas' + state.ch + '-' + (state.detail ?? state.group);
  if (state.tab === 3) return 'viva' + state.viva;
  if (state.tab === 5 && state.book) return 'book' + state.book;
  return state.tab;
}
// On wider screens the text beside a study image scrolls independently.
function saveScroll() {
  const id = scrollKey();
  state.scroll[id] = scrollY;
  const pane = main.querySelector('.study > .box');
  if (pane) state.scroll['pane-' + id] = pane.scrollTop;
}
function restoreScroll() {
  const id = scrollKey();
  scrollTo(0, state.scroll[id] || 0);
  const pane = main.querySelector('.study > .box');
  if (pane) pane.scrollTop = state.scroll['pane-' + id] || 0;
}
function go(update, top = false) {
  saveScroll();
  Object.assign(state, update);
  try {
    history.pushState(loc(), '');
  } catch {}
  render(false);
  if (top) scrollTo(0, 0);
  else restoreScroll();
}
function navigate(tab) {
  if (state.tab === tab && tab === 0) return go({ detail: null });
  if (state.tab === tab && tab === 5 && state.book) return go({ book: null });
  if (tab === 3 && state.tab === 0 && state.viva !== (state.detail ?? selected()[0].id))
    return ask(state.detail ?? selected()[0].id);
  go({ tab });
}
addEventListener('popstate', (e) => {
  if (e.state?.tab != null) {
    saveScroll();
    Object.assign(state, e.state);
    render(false);
    restoreScroll();
  }
});
addEventListener('pagehide', () => {
  saveScroll();
  persist();
});
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey || modal.open) return;
  if (document.querySelector('.av-dialog[open]')) return;
  if (state.tab === 0 && state.detail != null && !e.target.closest('.av')) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const direction = e.key === 'ArrowLeft' ? 'Previous' : 'Next';
      main.querySelector('[aria-label="' + direction + ' topic"]').click();
      return;
    }
    if (e.key.toLowerCase() === 'f' && !e.repeat) {
      e.preventDefault();
      viewers[0]?.expand();
      return;
    }
  }
  if (e.key === '/') {
    e.preventDefault();
    searchSlides();
  }
});
try {
  history.scrollRestoration = 'manual';
  history.replaceState(loc(), '');
} catch {}
render(false);
restoreScroll();

function chooseSet() {
  popup('Practice sets', '<div class="pad">' + examTools() + '</div>');
}
