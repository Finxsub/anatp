// One entry per distinct college station. Keep the original page order explicit:
// neighbouring scans are not always a question followed by its key. When both
// are available, use the printed diagram in preference to handwritten notes.
// "clean-" means the embedded scan from that page without the PDF pen layer.
window.chartPairs = {
  'Pons · facial colliculus': [['0-32', '0-33']],
  'Open medulla · olive': [['0-34', '0-35']],
  'Closed medulla · sensory crossing': [['0-36', '0-37']],
  'Midbrain · superior colliculus': [['0-38', '0-39']],
  'Midbrain · inferior colliculus': [['0-40', '0-41']],
  // Use the A–D version matching the topic. AT-3 p. 11 has an extra E.
  'Horizontal brain · basal nuclei': [['0-46', '0-47']],
  'Spinal cord & cauda equina': [['clean-10-3', '0-31']],
  'Cord tracts & Brown-Séquard syndrome': [['0-42', '0-43']],

  Fertilization: [['0-4', '0-5']],
  'Antral follicle': [['0-6', '0-7']],
  'Bilaminar embryonic disc': [['0-8', '0-9']],
  Gastrulation: [['0-10', '0-11']],
  Spermatogenesis: [['0-12', '0-13']],
  'Facial prominences': [['0-14', '0-15']],
  'Chorionic villi': [['0-16', '0-17']],
  Implantation: [['0-18', '0-19']],
  'Ectopic implantation': [['0-20', '0-21']],
  'Fetal skull': [['0-44', '0-45']],
  'Conjoined twins': [['0-1', '9-4']],
  Omphalocele: [['0-3', '8-19']],
  'Amniotic band syndrome': [['clean-9-2', '9-2']],
  Anencephaly: [['clean-9-3', '9-3']],

  'Down syndrome': [['0-28', '9-6']],
  'Turner syndrome': [['0-27', '9-5']],
  'Klinefelter syndrome': [
    ['0-23', '9-7'],
    ['0-26', '9-10'],
  ],
  'Patau syndrome': [['0-24', '9-9']],
  'Autosomal dominant': [['0-29', '10-6']],
  'X-linked recessive': [['0-30', '10-5']],
  'Autosomal recessive': [['clean-10-7', '10-7']],
};

// These stations test the marks on the chart, separately from the topic's
// broader recall questions and the gross spinal cord specimen.
window.chartPrompts = {
  'clean-10-7': {
    qa: [
      [
        'Half-filled symbols are carriers and fully shaded symbols are affected. Explain the inheritance pattern and recurrence risk.',
        [
          'Both parents carry the trait and are unaffected.',
          'Affected siblings can be of either sex.',
          'For two carriers, each pregnancy has a 1 in 4 chance of an affected child.',
        ],
      ],
    ],
  },
  'clean-10-3': {
    qa: [
      [
        'Identify the structures marked A–D.',
        ['A · Fasciculus gracilis', 'B · Dorsal horn', 'C · Lateral horn', 'D · Anterior median fissure'],
      ],
    ],
  },
  '0-42': {
    qa: [
      [
        'Read the yellow side of the college chart from top to bottom. Name each tract.',
        [
          'Lateral corticospinal',
          'Rubrospinal',
          'Anterior corticospinal',
          'Olivospinal (historical label on this chart)',
          'Vestibulospinal',
          'Tectospinal',
        ],
      ],
      [
        'Name the tracts marked on the red side, from top to bottom.',
        [
          'Fasciculus gracilis',
          'Fasciculus cuneatus',
          'Dorsolateral tract',
          'Posterior spinocerebellar',
          'Lateral spinothalamic',
          'Anterior spinocerebellar',
          'Spino-olivary',
          'Anterior spinothalamic',
        ],
      ],
    ],
  },
};
