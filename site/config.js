// Document order: OSPE Charts, compiled volumes 1–7, M1 AT charts 1–3.
window.counts = [47, 20, 20, 20, 20, 20, 20, 9, 20, 20, 11];
window.documents = [
  'Anatomy OSPE Charts.pdf',
  ...Array.from({length: 7}, (_, i) => 'Anatomy OSPE compiled-' + (i + 1) + '.pdf'),
  ...Array.from({length: 3}, (_, i) => 'M1 ANAT OSPE Charts - AT-' + (i + 1) + '.pdf'),
];
