// College page IDs use PDF page numbers. The viva follow-ups are study prompts.
// Marked chart keys refer to the printed leader lines, not added pen strokes.
// Corresponding M1 chart pages for the same OSPE chart.
window.atPages = {
  32: '9-13 9-14',
  34: '9-15 9-16',
  36: '9-11 9-12',
  38: '9-19 9-20',
  40: '9-17 9-18',
  42: '10-1 10-2',
  46: '10-10 10-11',
  31: '10-3 10-4',
};
window.neuro = (() => {
  const topics = [];
  let ch = 4,
    group = 'Brain';
  const add = (name, refs, qa, viva, blind) => {
    const item = { name, ch, group, pages: refs.split(' '), qa: qa.map(([q, a]) => [q, a.split('|')]), viva };
    if (blind) item.blind = '0-' + blind;
    topics.push(item);
  };
  function chart(name, page, key, features, viva) {
    add(
      name,
      '0-' + page + ' 0-' + (page + 1),
      [
        ['Identify labels A–D.', key],
        ['How do you recognise this section?', features],
      ],
      viva,
      page,
    );
  }
  add(
    'Superolateral cerebrum',
    '6-14 6-15 6-16 6-13',
    [
      [
        'Name the three poles.',
        'Frontal — anterior|Occipital — posterior|Temporal — anterior end of temporal lobe',
      ],
      [
        'Locate the central sulcus and its neighbours.',
        'Central sulcus separates frontal and parietal lobes|Precentral gyrus in front — primary motor cortex|Postcentral gyrus behind — primary somatosensory cortex',
      ],
      [
        'Identify other surface landmarks.',
        'Lateral sulcus above the temporal lobe|Superior, middle and inferior frontal gyri|Superior, middle and inferior temporal gyri',
      ],
    ],
    [
      [
        'Which cortical area lies just in front of the central sulcus?',
        'Primary motor cortex, Brodmann area 4.',
      ],
      ['Where is the hand represented?', 'On the lateral precentral gyrus, above the face area.'],
      [
        'Why does a lesion here weaken the opposite hand?',
        'Most corticospinal fibres cross in the caudal medulla.',
      ],
      ['What cortex lies deep in the lateral sulcus?', 'The insula.'],
    ],
  );
  topics.at(-1).specimen = 'cerebrum-lateral';
  add(
    'Medial cerebrum & corpus callosum',
    '6-18 6-16 6-13',
    [
      ['Trace the corpus callosum.', 'Rostrum|Genu — anterior bend|Body|Splenium — thick posterior end'],
      [
        'Identify the medial landmarks.',
        'Cingulate gyrus above the corpus callosum|Fornix below it|Parieto-occipital sulcus between parietal and occipital lobes|Cuneus between parieto-occipital and calcarine sulci|Lingual gyrus below the calcarine sulcus',
      ],
    ],
    [
      ['What fibres run in the corpus callosum?', 'Commissural fibres linking the cerebral hemispheres.'],
      ['Where is the primary visual cortex?', 'Along both banks of the calcarine sulcus, area 17.'],
      ['What borders the cuneus inferiorly?', 'The calcarine sulcus.'],
      ['Where are movements of the opposite foot represented?', 'Anterior part of the paracentral lobule.'],
    ],
  );
  topics.at(-1).specimen = 'cerebrum-medial';
  add(
    'Coronal brain sections & ventricles',
    '6-16 6-17 6-18',
    [
      [
        'How do you orient a coronal section?',
        'Cortex around the outside|Corpus callosum above the lateral ventricles|Septum pellucidum between their frontal horns|Third ventricle between the thalami',
      ],
      [
        'Trace the CSF pathway.',
        'Lateral ventricles → interventricular foramina|Third ventricle → cerebral aqueduct|Fourth ventricle → median and lateral apertures|Subarachnoid space → arachnoid granulations → dural venous sinuses',
      ],
    ],
    [
      ['What produces most CSF?', 'The choroid plexuses.'],
      ['Which part of the brain contains the aqueduct?', 'Midbrain.'],
      [
        'Which ventricles enlarge if the aqueduct is blocked?',
        'Both lateral ventricles and the third ventricle.',
      ],
      ['What lies behind the fourth ventricle?', 'The cerebellum.'],
    ],
  );
  add(
    'Inferior brain & brainstem',
    '6-17 6-18 6-13',
    [
      [
        'Identify the brainstem from above down.',
        'Midbrain — two cerebral peduncles|Pons — ventral bulge and basilar groove|Medulla — pyramids beside the anterior median fissure and olives lateral to them',
      ],
      [
        'Find the cranial nerve landmarks.',
        'Olfactory bulb and tract on orbital surface|Optic nerves converge at chiasm|III in interpeduncular fossa|V emerges from side of pons|IX, X and cranial XI rootlets behind olive|XII between pyramid and olive',
      ],
    ],
    [
      ['Which retinal fibres cross at the optic chiasm?', 'Nasal retinal fibres.'],
      ['Which artery lies in the ventral groove of the pons?', 'Basilar artery.'],
      ['Which nerve emerges from the dorsal brainstem?', 'Trochlear nerve, below the inferior colliculus.'],
      ['Which roots lie at the pontomedullary junction?', 'VI near the midline, VII and VIII laterally.'],
    ],
  );
  chart(
    'Pons · facial colliculus',
    32,
    'A — inferior cerebellar peduncle|B — medial lemniscus|C — facial nerve|D — pontine nuclei',
    'Fourth ventricle behind|Facial fibres loop around abducens nucleus|Ventral pontine nuclei and transverse pontocerebellar fibres|Middle cerebellar peduncles laterally',
    [
      [
        'What forms the facial colliculus?',
        'Abducens nucleus with the internal genu of the facial nerve looping around it.',
      ],
      ['Which muscle does the abducens nerve supply?', 'Lateral rectus, which abducts the eye.'],
      ['Which pathway uses the trapezoid body?', 'Crossing fibres of the auditory pathway.'],
      ['Which peduncle carries pontocerebellar fibres?', 'The middle cerebellar peduncle.'],
    ],
  );
  chart(
    'Open medulla · olive',
    34,
    'A — nucleus of solitary tract|B — spinal trigeminal nucleus and tract|C — medial lemniscus|D — hypoglossal nerve',
    'Open fourth ventricle|Folded inferior olivary nucleus|Ventral pyramids|Hypoglossal rootlets between pyramid and olive',
    [
      ['What is the solitary nucleus concerned with?', 'Taste and visceral sensation.'],
      ['What enters the spinal trigeminal nucleus?', 'Pain and temperature information from the face.'],
      ['Where do hypoglossal roots emerge?', 'Preolivary sulcus.'],
      [
        'Which way does the tongue deviate in an isolated XII nerve lesion?',
        'Towards the weak side on protrusion.',
      ],
    ],
  );
  chart(
    'Closed medulla · sensory crossing',
    36,
    'A — cuneate nucleus|B — spinal trigeminal nucleus and tract|C — hypoglossal nucleus|D — pyramid',
    'Central canal present|Gracile nucleus medial, cuneate nucleus lateral|Internal arcuate fibres cross to form medial lemniscus|Pyramids ventral',
    [
      [
        'Which sensory modalities cross here?',
        'Discriminative touch, vibration and conscious proprioception.',
      ],
      ['Which nucleus receives lower limb fibres?', 'Gracile nucleus.'],
      ['Where do crossed fibres ascend next?', 'In the medial lemniscus to the VPL nucleus of the thalamus.'],
      ['What crosses at a lower level?', 'Most corticospinal fibres at the pyramidal decussation.'],
    ],
  );
  chart(
    'Midbrain · superior colliculus',
    38,
    'A — pretectal nucleus|B — red nucleus|C — corticospinal and corticonuclear fibres in crus cerebri|D — oculomotor nerve',
    'Cerebral aqueduct|Superior colliculi dorsally|Paired red nuclei|Substantia nigra separates tegmentum and crus cerebri',
    [
      ['Which reflex uses the pretectal nuclei?', 'Pupillary light reflex.'],
      [
        'What are its afferent and efferent nerves?',
        'Optic nerve in, oculomotor parasympathetic fibres out.',
      ],
      [
        'Why does the other pupil constrict too?',
        'Each pretectal region projects to both Edinger–Westphal nuclei.',
      ],
      ['Where does III emerge?', 'Interpeduncular fossa.'],
    ],
  );
  chart(
    'Midbrain · inferior colliculus',
    40,
    'A — trochlear nerve|B — substantia nigra|C — corticospinal and corticonuclear fibres|D — crossing of superior cerebellar peduncles',
    'Inferior colliculi dorsally|Cerebral aqueduct|Trochlear nucleus|Decussation in central tegmentum',
    [
      ['Which sensory pathway uses this colliculus?', 'Auditory pathway.'],
      ['Where does it relay next?', 'Medial geniculate body of the thalamus.'],
      ['What is unusual about the trochlear nerve?', 'Its fibres cross and exit dorsally.'],
      ['Which muscle does IV supply?', 'Superior oblique, which depresses the adducted eye.'],
    ],
  );
  add(
    'Horizontal brain · basal nuclei',
    '0-46 0-47 6-17',
    [
      [
        'Identify A–D using their relations.',
        'A — head of caudate beside frontal horn|B — internal capsule near its bend|C — globus pallidus in the medial lentiform nucleus|D — thalamus beside third ventricle',
      ],
      [
        'Trace the internal capsule.',
        'Anterior limb between caudate head and lentiform nucleus|Genu at the bend|Posterior limb between thalamus and lentiform nucleus',
      ],
    ],
    [
      ['What forms the lentiform nucleus?', 'Putamen laterally and globus pallidus medially.'],
      ['What is lateral to the putamen?', 'External capsule, then claustrum, extreme capsule and insula.'],
      ['Where do corticobulbar fibres pass?', 'Mainly through the genu.'],
      [
        'Which fibres explain contralateral weakness after posterior limb injury?',
        'Corticospinal fibres before their medullary crossing.',
      ],
    ],
    46,
  );
  topics.at(-1).reviewNote =
    'The A–D labels on OSPE Charts p. 46 are provisional. Confirm the printed leader lines with an instructor.';
  group = 'Spinal cord & meninges';
  add(
    'Spinal cord & cauda equina',
    '7-1 0-31 0-43',
    [
      [
        'Where does the cord begin and end?',
        'Continuous with medulla at foramen magnum|Adult conus usually at L1–L2|At birth often L2–L3, ascending relative to vertebrae with growth',
      ],
      [
        'Identify the features of the transverse section.',
        'Deep anterior median fissure|Slender posterior sensory horns|Broad anterior motor horns|Lateral horn prominent in thoracic cord|Fasciculus gracilis beside posterior median septum',
      ],
    ],
    [
      ['Why do lumbar and sacral roots descend?', 'The vertebral column grows longer than the cord.'],
      ['What is the bundle below the conus called?', 'Cauda equina.'],
      [
        'Where is a lumbar puncture usually performed in adults?',
        'L3–L4 or L4–L5, below the cord in the lumbar cistern.',
      ],
      ['Where does the dural sac end?', 'Around S2.'],
    ],
  );
  topics.at(-1).specimen = 'cord-cauda';
  add(
    'Cord tracts & Brown-Séquard syndrome',
    '0-42 0-43 7-1',
    [
      [
        'Name ascending tracts and functions.',
        'Gracilis and cuneatus — fine touch, position and vibration|Lateral spinothalamic — pain and temperature|Anterior spinothalamic — crude touch and pressure|Anterior and posterior spinocerebellar — unconscious proprioception',
      ],
      [
        'Name descending tracts.',
        'Lateral and anterior corticospinal — voluntary movement|Vestibulospinal — balance and posture|Tectospinal — orienting head movements|Rubrospinal — influences limb movement',
      ],
      [
        'What happens after hemisection below the lesion?',
        'Ipsilateral motor weakness with upper motor neuron signs after spinal shock|Ipsilateral loss of vibration and position sense|Contralateral pain and temperature loss beginning about 1–2 segments lower',
      ],
    ],
    [
      ['Which syndrome follows cord hemisection?', 'Brown-Séquard syndrome.'],
      [
        'Why is position sense lost on the side of the lesion?',
        'Dorsal column fibres cross higher, in the medulla.',
      ],
      [
        'Why is pain lost on the opposite side?',
        'Second-order pain fibres cross in the cord through the anterior white commissure.',
      ],
      [
        'What motor sign may occur at the lesion itself?',
        'Segmental lower motor neuron weakness if the anterior horn is injured.',
      ],
    ],
    42,
  );
  add(
    'Meninges & meningeal vessels',
    '6-19 6-20',
    [
      [
        'Name the layers from outside in.',
        'Dura mater — tough outer covering|Arachnoid — bridges sulci|Pia mater — closely follows the brain surface',
      ],
      [
        'Trace the middle meningeal artery.',
        'Branch of maxillary artery|Enters through foramen spinosum|Runs between skull and meningeal dura|Anterior branch lies deep to pterion',
      ],
    ],
    [
      ['What may rupture in a pterion fracture?', 'Anterior branch of the middle meningeal artery.'],
      ['Which haematoma can follow?', 'Extradural (epidural) haematoma.'],
      ['What tends to tear in a subdural haematoma?', 'Bridging veins.'],
      ['Where is CSF around the brain?', 'In the subarachnoid space between arachnoid and pia.'],
      [
        'Where can dural pain be referred?',
        'Forehead for supratentorial dura, occiput and upper neck for infratentorial dura.',
      ],
    ],
  );
  add(
    'Dura · folds & venous sinuses',
    '6-20 6-19',
    [
      [
        'Match each fold with its sinuses.',
        'Falx cerebri — superior and inferior sagittal, straight at tentorial junction|Tentorium cerebelli — transverse and superior petrosal|Falx cerebelli — occipital|Diaphragma sellae — intercavernous sinuses',
      ],
      [
        'Where are the folds?',
        'Falx cerebri between cerebral hemispheres|Tentorium between cerebrum and cerebellum|Falx cerebelli between cerebellar hemispheres|Diaphragma over pituitary fossa',
      ],
    ],
    [
      ['What passes through the tentorial notch?', 'Midbrain.'],
      ['What pierces the diaphragma sellae?', 'Pituitary stalk.'],
      ['How does the straight sinus begin?', 'Union of inferior sagittal sinus and great cerebral vein.'],
    ],
  );
  ch = 5;
  group = 'Joint identification';
  add(
    'Shoulder joint',
    '7-2 7-4',
    [
      [
        'Type and articular surfaces?',
        'Synovial ball and socket|Head of humerus|Glenoid cavity of scapula|Glenoid labrum deepens the socket',
      ],
      [
        'What stabilises it?',
        'Rotator cuff tendons|Glenoid labrum|Glenohumeral ligaments|Long head of biceps tendon',
      ],
    ],
    [
      ['Which muscles form the cuff?', 'Supraspinatus, infraspinatus, teres minor and subscapularis.'],
      ['Where is the cuff deficient?', 'Inferiorly.'],
      ['Which direction is dislocation most common?', 'Anteroinferior.'],
      [
        'Which nerve may be damaged?',
        'Axillary nerve, affecting deltoid and sensation over the lateral shoulder.',
      ],
    ],
  );
  add(
    'Knee joint & cruciate ligaments',
    '7-3 7-2',
    [
      [
        'Type and articular surfaces?',
        'Synovial modified hinge|Femoral condyles with tibial condyles|Patella with patellar surface of femur|Menisci improve congruence',
      ],
      [
        'Trace both cruciate ligaments.',
        'ACL — anterior tibial intercondylar area to medial face of lateral femoral condyle|PCL — posterior tibial intercondylar area to lateral face of medial femoral condyle|Both intracapsular but extrasynovial',
      ],
      [
        'What do they prevent?',
        'ACL — excessive forward displacement of tibia relative to femur|PCL — excessive backward displacement of tibia relative to femur',
      ],
    ],
    [
      ['Which ligament does an anterior drawer test assess?', 'Anterior cruciate ligament.'],
      ['Which meniscus is less mobile?', 'Medial meniscus, attached to the tibial collateral ligament.'],
      ['Which muscle unlocks the knee?', 'Popliteus.'],
      ['How does it unlock a weight-bearing knee?', 'By laterally rotating the femur on the fixed tibia.'],
    ],
  );
  topics.at(-1).blind = '7-3';
  add(
    'Elbow joint',
    '7-6 7-4 7-2',
    [
      [
        'Type and articular surfaces?',
        'Synovial hinge|Trochlea of humerus with trochlear notch of ulna|Capitulum of humerus with superior surface of radial head',
      ],
      [
        'Name the movements and muscles.',
        'Flexion — brachialis, biceps and brachioradialis|Extension — triceps assisted by anconeus|Pronation and supination occur at radioulnar joints',
      ],
    ],
    [
      ['Which neighbouring joint shares the capsule?', 'Proximal radioulnar joint.'],
      ['Which ligament holds the radial head?', 'Annular ligament.'],
      [
        'What can slip under it in a pulled elbow?',
        'The radial head may partially slip out of the annular ligament in a child.',
      ],
      ['Which nerve runs behind the medial epicondyle?', 'Ulnar nerve.'],
    ],
  );
  topics.at(-1).blind = '7-6';
  add(
    'Hip joint',
    '7-2 3-8 3-11',
    [
      [
        'Type and articular surfaces?',
        'Synovial ball and socket|Head of femur except its fovea|Lunate surface of acetabulum|Acetabular labrum deepens the socket',
      ],
      ['Name the capsular ligaments.', 'Iliofemoral|Pubofemoral|Ischiofemoral'],
    ],
    [
      ['Which ligament strongly resists hyperextension?', 'Iliofemoral ligament.'],
      [
        'Why is the hip more stable than the shoulder?',
        'Deeper socket, labrum and strong capsule with reinforcing ligaments.',
      ],
      [
        'Which vessels mainly supply the adult femoral head?',
        'Retinacular branches of the medial circumflex femoral artery.',
      ],
      [
        'Why can a displaced intracapsular neck fracture cause avascular necrosis?',
        'It can interrupt those retinacular vessels.',
      ],
    ],
  );
  add(
    'Ankle joint',
    '7-5 7-2',
    [
      [
        'Type and articular surfaces?',
        'Synovial hinge|Distal tibia and medial malleolus|Lateral malleolus of fibula|Mortise receives the trochlea of talus',
      ],
      [
        'What movements occur?',
        'Dorsiflexion — tibialis anterior and toe extensors|Plantarflexion — gastrocnemius and soleus|Most inversion and eversion occur below the ankle at hindfoot joints',
      ],
    ],
    [
      ['In which position is the ankle most stable?', 'Dorsiflexion.'],
      ['Why?', 'The wider anterior trochlea of the talus wedges into the mortise.'],
      [
        'Which ligament is commonly injured in plantarflexion with inversion?',
        'Anterior talofibular ligament.',
      ],
      ['Which ligament supports the medial side?', 'Deltoid ligament.'],
    ],
  );
  topics.at(-1).blind = '7-5';
  ch = 8;
  group = 'Special sense station';
  add(
    'Eye · orbit & optic nerve',
    '7-7',
    [
      [
        'Identify the structures in the orbit.',
        'Optic nerve leaves posterior globe|Ophthalmic artery accompanies optic nerve through optic canal|Lacrimal gland lies superolaterally|Trochlea lies superomedially',
      ],
      [
        'State the pathway of tears.',
        'Lacrimal gland → conjunctival sac|Lacrimal puncta → canaliculi|Lacrimal sac → nasolacrimal duct|Inferior meatus of nose',
      ],
    ],
    [
      ['Which artery gives rise to the ophthalmic artery?', 'Internal carotid artery.'],
      ['What travels through the optic canal?', 'Optic nerve and ophthalmic artery.'],
      [
        'Which cranial nerve provides secretomotor fibres for the lacrimal gland?',
        'Facial nerve via the greater petrosal nerve and pterygopalatine ganglion.',
      ],
      [
        'How do you side the eye model?',
        'Place the cornea anteriorly, lacrimal gland superolaterally and trochlea superomedially.',
      ],
    ],
  );
  add(
    'Eye · extraocular muscles',
    '7-7',
    [
      [
        'Match muscles to nerves.',
        'Lateral rectus — abducens (VI)|Superior oblique — trochlear (IV)|Remaining recti and inferior oblique — oculomotor (III)|Levator palpebrae superioris — III',
      ],
      [
        'How do you isolate the vertical movements?',
        'Abduct then look up — superior rectus|Abduct then look down — inferior rectus|Adduct then look up — inferior oblique|Adduct then look down — superior oblique',
      ],
    ],
    [
      [
        'What elevates the upper eyelid?',
        'Levator palpebrae superioris, assisted by superior tarsal muscle.',
      ],
      [
        'What can an isolated III nerve palsy cause?',
        'Ptosis and a down-and-out eye, sometimes a dilated pupil.',
      ],
      ['Why does the eye turn out?', 'Unopposed lateral rectus abducts it.'],
      ['Which muscle passes through the trochlea?', 'Tendon of superior oblique.'],
    ],
  );
  add(
    'External ear & tympanic membrane',
    '7-8',
    [
      [
        'Name the auricular landmarks.',
        'A — helix, outer rim|B — antihelix, inner ridge|C — triangular fossa between its crura|D — antitragus opposite tragus|Concha leads to external acoustic meatus|Lobule forms soft lower end',
      ],
      [
        'Identify tympanic membrane landmarks.',
        'Handle of malleus ends at umbo|Pars flaccida above malleolar folds|Larger pars tensa below|Cone of light in anteroinferior quadrant',
      ],
    ],
    [
      ['Which cartilage forms most of the auricle?', 'Elastic cartilage.'],
      ['Which part lacks cartilage?', 'Lobule.'],
      ['What does the tympanic membrane separate?', 'External acoustic meatus and middle ear.'],
      ['Where is the light reflex normally seen?', 'About 5 o’clock on the right, 7 o’clock on the left.'],
    ],
  );
  add(
    'Middle & inner ear',
    '7-8',
    [
      [
        'Trace sound conduction.',
        'Tympanic membrane → malleus|Incus → stapes|Stapes footplate at oval window|Fluid movement in cochlea stimulates hair cells',
      ],
      [
        'Identify the balance organs.',
        'Anterior, posterior and lateral semicircular ducts — angular acceleration|Utricle and saccule — linear acceleration and head tilt|Vestibular division of VIII carries balance signals',
      ],
    ],
    [
      ['Which ossicle attaches to the tympanic membrane?', 'Malleus.'],
      ['Which muscle damps movement of the stapes?', 'Stapedius, supplied by facial nerve.'],
      [
        'Why can facial palsy cause hyperacusis?',
        'Loss of stapedius function reduces damping of loud sounds.',
      ],
      ['Which opening relieves pressure in the cochlea?', 'Round window.'],
      ['Where does the auditory tube open?', 'Lateral wall of the nasopharynx.'],
    ],
  );
  return topics;
})();
