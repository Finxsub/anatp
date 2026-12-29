// Study gallery order. Keys are exact topic names so an incidental word in a
// title cannot pull in an unrelated figure. Page IDs refer to the original PDFs.
window.imageSelection = (() => {
  const selections = {};
  function select(name, first, refs, omit = []) {
    const entry = { first, refs: refs.split(' ').filter(Boolean), omit };
    selections[name] = entry;
    return entry;
  }
  function figure(name, key, refs, omit) {
    const entry = select(name, 'figures/' + key + '.jpg', refs, omit);
    entry.page = key.split('-').slice(0, 2).join('-');
    return entry;
  }

  // The unlabelled college field is already cropped for each histology topic.
  const histologyRefs = {
    'Simple cuboidal epithelium': '403',
    'Hyaline cartilage': '906 608',
    'Skeletal muscle': '1007',
    'Cerebellum': '1208 1312',
    'Simple squamous epithelium': '403',
    'Elastic cartilage': '1404',
    'Cardiac muscle': '1020',
    'Spinal cord': '1615 1209',
    'Simple columnar epithelium': '403',
    'Pseudostratified epithelium': '403',
    'Stratified squamous · nonkeratinized': '403',
    'Stratified squamous · keratinized': '502 403',
    'Transitional epithelium': '',
    'Thin skin': '501 502',
    'Thick skin': '502 501',
    'Compact bone · transverse': '603 604 606',
    'Compact bone · longitudinal': '603 604 606',
    'Spongy bone': '606 603',
    'Fibrocartilage': '716 906',
    'Smooth muscle': '1028',
    'Cerebral cortex': '1208 1209 1306',
    'Cornea': '1413 1411',
    'Retina': '1413 1204',
    'Sympathetic ganglion': '1210 1207 1501',
    'Spinal ganglion': '1207 1210',
    'Tendon': '1101',
    'Dense irregular tissue': '501',
    'Areolar tissue': '501',
    'Adipose tissue': '501',
    'Mucous gland': '406',
    'Serous gland': '406',
    'Mixed gland': '406',
  };
  for (const t of histology) {
    select(t.name, 's' + t.field, histologyRefs[t.name] || '');
  }

  // Bones and muscles. Keep each original slide available alongside its
  // focused panel, including the labelled full slide for the skull base.
  figure('Clavicle', '2-19-164', '802 914');
  figure('Scapula', '2-20-171', '803 802 914');
  figure('Humerus', '3-3-52', '804 914 915');
  figure('Radius', '3-4-59', '805 915').pins = [
    [21, 48, 'Radius · anterior view'], [82, 48, 'Radius · posterior view'],
  ];
  figure('Ulna', '3-4-59', '805 915').pins = [
    [31, 48, 'Ulna · anterior view'], [72, 48, 'Ulna · posterior view'],
  ];
  figure('Carpal bones · X-ray', '3-6-71', '806 805');
  figure('Hip bone', '3-8-90', '808 807 916');
  figure('Femur', '3-11-119', '810 916 917');
  figure('Tibia', '3-13-136', '811 917 919');
  figure('Fibula', '3-16-155', '811 919');
  select('Patella', 'refs/917.webp', '917').pins = [[24, 73, 'Patella']];
  figure('Skull · cranial and facial bones', '3-19-174', '704 705 711 713');
  figure('Skull sutures & fontanelles', '3-18-168', '905 901 702');
  figure('Pterion · lateral skull', '3-20-179', '705 708 709');
  figure('Skull base · foramina', '4-1-26', '707 727 709 710');
  figure('Mandible', '4-3-52', '726 705');
  figure('Sternum', '4-4-58', '721');
  figure('Typical rib', '4-6-70', '721 732');
  figure('First rib', '4-7-78', '721');
  figure('Second rib', '4-8-85', '721');
  select('Lower atypical ribs', 'refs/721.webp', '721').pins = [
    [67, 64, 'Rib 11'], [68, 72, 'Rib 12'],
  ];
  figure('Typical cervical vertebra', '4-11-106', '723 718');
  figure('Atlas · C1', '4-12-113-c1', '723 912');
  figure('Axis · C2', '4-12-113-c2', '723 912');
  figure('Vertebra prominens · C7', '4-12-113-c7', '723 718');
  figure('Thoracic vertebrae', '4-14-127', '719 732 718');
  figure('Lumbar vertebrae', '4-16-139', '725 718');

  // Where the muscle slide only contains notes, use the matching labelled
  // attachment on a college osteology plate. Pins identify attachment sites,
  // not muscle bellies. The external group provides whole-muscle context.
  function attachment(name, key, bone, x, y, refs) {
    const entry = figure(name, key, refs);
    entry.caption = name + ' · attachment on ' + bone;
    entry.pins = [[x, y, name + ' attachment']];
  }
  figure('Pectoralis major', '4-19-165', '1119 1105');
  figure('Pectoralis minor', '4-20-171', '1118 1105');
  attachment('Biceps brachii', '2-20-170', 'scapula', 40, 22, '1120 1101 1105');
  attachment('Coracobrachialis', '3-3-52', 'humerus', 29, 42, '1119 1129');
  attachment('Brachialis', '3-3-52', 'humerus', 26, 51, '1120 1105');
  figure('Triceps brachii', '5-2-41', '1120 1119 1105');
  attachment('Brachioradialis', '3-3-52', 'humerus', 22, 78, '1120 1105');
  attachment('Pronator teres', '3-5-66', 'radius', 24, 52, '1120 1130');
  attachment('Deltoid', '3-3-52', 'humerus', 23, 42, '1119 1118 1105');
  attachment('Rectus femoris', '3-10-103', 'hip bone', 62, 49, '1122 1105 1133');
  attachment('Vastus medialis', '3-12-125', 'femur', 22, 20, '1122 1105 1133');
  attachment('Vastus lateralis', '3-12-125', 'femur', 17, 15, '1122 1105 1133');
  attachment('Vastus intermedius', '3-12-125', 'femur', 18, 27, '1133 1122');
  attachment('Sartorius', '3-10-103', 'hip bone', 69, 39, '1122 1105 1133');
  attachment('Gracilis', '3-10-103', 'hip bone', 62, 77, '1122 1105 1133');
  attachment('Gluteus maximus', '3-10-103', 'hip bone', 36, 29, '1105 1122');
  attachment('Gluteus medius', '3-10-103', 'hip bone', 45, 22, '1122 1105');
  attachment('Biceps femoris', '3-12-125', 'femur', 77, 36, '1122 1105 1133');
  attachment('Semitendinosus', '3-10-103', 'hip bone', 36, 81, '1122 1105 1133');
  attachment('Semimembranosus', '3-14-143', 'tibia', 70, 9, '1122 1105 1133');
  attachment('Gastrocnemius', '3-12-125', 'femur', 76, 85, '1123 1105 1134');
  attachment('Soleus', '3-14-143', 'tibia', 74, 28, '1123 1105 1134');
  attachment('Trapezius', '2-19-164', 'clavicle', 28, 9, '1118 1610 1117');
  attachment('Sternocleidomastoid', '2-19-164', 'clavicle', 67, 20, '1610 1117 1105');
  select('Masseter', 'refs/1108.webp', '1108 726').pins = [[22, 64, 'Masseter']];
  select('Orbicularis oculi', 'refs/1106.webp', '1106').pins = [[16, 42, 'Orbicularis oculi']];
  select('Orbicularis oris', 'refs/1106.webp', '1106').pins = [[22, 75, 'Orbicularis oris']];
  attachment('External oblique', '3-10-103', 'hip bone', 59, 17, '1112 1105');
  attachment('Internal oblique', '3-10-103', 'hip bone', 54, 13, '1112');
  attachment('Rectus abdominis', '3-10-103', 'hip bone', 65, 73, '1112 1105');

  figure('Radial nerve', '5-18-151', '1321 1120', ['5-18']).pins = [
    [55, 24, 'Radial nerve'], [52, 53, 'Supinator'], [58, 73, 'Superficial branch'],
  ];
  figure('Median nerve', '5-17-144', '1321 1120').pins = [
    [45, 30, 'Median nerve'], [49, 45, 'Pronator teres'], [45, 72, 'Flexor retinaculum'],
  ];
  figure('Ulnar nerve', '5-17-141', '1321').pins = [
    [47, 25, 'Ulnar nerve'], [44, 39, 'Medial epicondyle'], [41, 81, 'Deep terminal branch'],
  ];
  figure('Musculocutaneous nerve', '5-19-158', '1101 1321').pins = [
    [33, 28, 'Coracobrachialis'], [27, 39, 'Biceps brachii'], [29, 77, 'Lateral cutaneous nerve of forearm'],
  ];
  figure('Axillary nerve', '5-19-161', '1119 1321').pins = [
    [54, 28, 'Axillary nerve'], [37, 46, 'Teres minor'], [58, 58, 'Deltoid'],
  ];
  figure('Femoral nerve', '6-3-51', '1321 1133').pins = [
    [49, 18, 'Femoral nerve'], [48, 30, 'Lateral circumflex femoral artery'], [45, 59, 'Saphenous nerve'],
  ];
  figure('Sciatic nerve', '6-4-57', '1321 1133').pins = [
    [50, 34, 'Piriformis'], [52, 72, 'Tibial nerve'], [56, 72, 'Common fibular nerve'],
  ];
  figure('Tibial nerve', '6-5-64', '1123 1134').pins = [
    [44, 23, 'Popliteal artery'], [46, 39, 'Sural nerve'], [40, 63, 'Medial plantar nerve'],
  ];
  figure('Common fibular nerve', '6-6-71', '1123 1134').pins = [
    [52, 17, 'Common fibular nerve'], [44, 42, 'Superficial fibular nerve'], [57, 52, 'Deep fibular nerve'],
  ];
  figure('Facial nerve · VII', '6-10-99', '1320 1106 1503').pins = [[56, 47, 'Facial nerve']];
  figure('Vagus nerve · X', '6-10-99', '1320 1503 1510').pins = [[34, 47, 'Vagus nerve']];
  figure('Hypoglossal nerve · XII', '6-10-99', '1320 1109', ['6-11']).pins = [[37, 42, 'Hypoglossal nerve']];
  figure('Oculomotor nerve · III', '6-17-150', '1412 1320').pins = [[48, 24, 'Oculomotor nerve']];
  figure('Trochlear nerve · IV', '6-17-150', '1412 1320').pins = [[53, 27, 'Trochlear nerve']];
  figure('Trigeminal nerve · V', '6-11-107', '1320 1108').pins = [
    [53, 48, 'Ophthalmic division'], [54, 62, 'Maxillary division'], [47, 70, 'Mandibular division'],
  ];
  // The inferior view on Compiled 6 p. 17 explicitly says VI is not visible.
  select('Abducens nerve · VI', 'refs/1320.webp', '1320 1412').pins = [[47, 66, 'Abducens nerve']];
  figure('Glossopharyngeal nerve · IX', '6-17-150', '1320 1503').pins = [[45, 32, 'Rootlets of IX, X and cranial XI']];

  select('Superolateral cerebrum', 'cerebrum-lateral', '1306 1305', ['6-13']);
  select('Medial cerebrum & corpus callosum', 'cerebrum-medial', '1305 1317', ['6-13']);
  figure('Coronal brain sections & ventricles', '6-16-144', '1317 1308').pins = [
    [45, 17, 'Corpus callosum'], [46, 50, 'Third ventricle'], [45, 86, 'Pons'],
  ];
  figure('Inferior brain & brainstem', '6-17-150', '1311 1320 1314', ['6-13']).pins = [
    [47, 63, 'Optic chiasma'], [46, 73, 'Crus cerebri'], [42, 76, 'Pons'], [43, 83, 'Olive'],
  ];
  select('Pons · facial colliculus', '0-33', '1311 1320');
  select('Open medulla · olive', '0-35', '1311 1320 1417');
  select('Closed medulla · sensory crossing', '0-37', '1417 1311');
  select('Midbrain · superior colliculus', '0-39', '1311 1320');
  select('Midbrain · inferior colliculus', '0-41', '1311 1320');
  select('Horizontal brain · basal nuclei', '0-47', '1308 1309');
  select('Spinal cord & cauda equina', 'cord-cauda', '1321 1615');
  select('Cord tracts & Brown-Séquard syndrome', '0-43', '1615 1417 1426');
  figure('Meninges & meningeal vessels', '6-19-167', '1316 1315 1317').blind = true;
  figure('Dura · folds & venous sinuses', '6-19-167', '1315 1316');

  // Compiled 7 p. 2 is a list of joints. Show the specimen first instead.
  figure('Shoulder joint', '7-4-55', '914 1119 909', ['7-2']).blind = true;
  figure('Knee joint & cruciate ligaments', '7-3-50', '917 909', ['7-2', '7-3']).blind = true;
  figure('Elbow joint', '7-6-66', '915 1101 909', ['7-2', '7-6']).blind = true;
  figure('Hip joint', '3-8-90', '916 808 909', ['7-2']).pins = [[58, 56, 'Lunate surface of acetabulum']];
  figure('Ankle joint', '7-5-61', '919 812 909', ['7-2', '7-5']).blind = true;

  select('Fertilization', '0-5', '2901 2904');
  select('Antral follicle', '0-7', 'Oogen');
  select('Bilaminar embryonic disc', '0-9', '2907');
  select('Gastrulation', '0-11', '2908');
  select('Spermatogenesis', '0-13', '');
  select('Facial prominences', '0-15', '');
  select('Chorionic villi', '0-17', '2910');
  select('Implantation', '0-19', '2905 2907 2904');
  select('Ectopic implantation', '0-21', '2905');
  select('Neurulation', '0-22', '2912 1301');
  select('Fetal skull', '0-45', '905 702');
  select('Conjoined twins', '0-1', '');
  select('Omphalocele', '0-3', '2913');
  select('Amniotic band syndrome', '9-2', '');
  select('Anencephaly', '9-3', '2912 1301');
  select('Down syndrome', '0-25', '2923', ['7-9']);
  select('Turner syndrome', '0-27', '2923', ['7-9']);
  select('Klinefelter syndrome', '0-23', '2923', ['7-9']);
  select('Patau syndrome', '0-24', '2923');
  select('Karyotype reading', '9-8', '2923');
  select('Autosomal dominant', '0-29', '2925');
  select('X-linked recessive', '0-30', '2928');
  select('Autosomal recessive', '10-7', '2926');

  figure('Eye · orbit & optic nerve', '7-7-71-orbit', '1411 1204 713 1413').pins = [
    [40, 50, 'Optic nerve'], [62, 31, 'Superior oblique'],
  ];
  figure('Eye · extraocular muscles', '7-7-71-muscles', '1412 1107 1419').pins = [
    [34, 37, 'Levator palpebrae superioris'], [62, 50, 'Superior rectus'], [46, 63, 'Lateral rectus'],
  ];
  figure('External ear & tympanic membrane', '7-8-76-outer', '1404 708').pins = [
    [27, 20, 'A · Helix'], [26, 41, 'B · Antihelix'], [39, 37, 'C · Triangular fossa'], [41, 65, 'D · Antitragus'],
  ];
  figure('Middle & inner ear', '7-8-76-middle', '1404 1406 1410 1409 1407').pins = [
    [50, 24, 'Semicircular canals'], [64, 39, 'Cochlea'], [53, 40, 'Stapes'],
  ];
  return selections;
})();
