// Page references use 1-based PDF pages, not printed slide numbers.
// Questions are study prompts. Viva chains are related follow-ups, not past papers.
window.limbs = (() => {
  const items = [];
  let group = 'Upper limb';
  function topic(ch, name, pages, qa, viva) {
    items.push({ ch, name, group, pages: pages.split(' '), qa: qa.map(([q, a]) => [q, a.split('|')]), viva });
  }
  function bone(name, pages, side, attach, viva) {
    topic(
      1,
      name,
      pages,
      [
        ['How do you orient and side it?', side],
        ['Which muscles attach where?', attach],
      ],
      viva,
    );
  }
  bone(
    'Clavicle',
    '2-19',
    'Thick sternal end medial|Flat acromial end lateral|Medial two-thirds convex forwards|Conoid tubercle below and behind',
    'Pectoralis major — anterior medial half|Deltoid — anterior lateral third|Trapezius — posterior lateral third|Subclavius — inferior groove|Sternocleidomastoid — upper medial third',
    [
      [
        'Why is it an unusual long bone?',
        'It lies horizontally, is subcutaneous and lacks a typical medullary cavity.',
      ],
      ['Which end meets the sternum?', 'The large medial end meets the manubrium.'],
      ['Which ligament attaches to the conoid tubercle?', 'Conoid part of the coracoclavicular ligament.'],
    ],
  );
  bone(
    'Scapula',
    '2-20 3-1 3-2',
    'Spine posterior|Glenoid cavity lateral|Inferior angle down|Concave costal surface anterior',
    'Supraglenoid tubercle — long head of biceps|Infraglenoid tubercle — long head of triceps|Coracoid — short head of biceps, coracobrachialis and pectoralis minor|Supraspinous fossa — supraspinatus|Infraspinous fossa — infraspinatus',
    [
      ['Which process continues the spine?', 'Acromion.'],
      ['What articulates with it?', 'Lateral end of the clavicle.'],
      ['Which muscle occupies the costal fossa?', 'Subscapularis.'],
    ],
  );
  bone(
    'Humerus',
    '3-3',
    'Head upwards, medially and backwards|Olecranon fossa posterior|Capitulum lateral|Medial epicondyle more prominent',
    'Greater tubercle from above — supraspinatus, infraspinatus, teres minor|Lesser tubercle — subscapularis|Deltoid tuberosity — deltoid|Lateral lip of bicipital groove — pectoralis major|Floor — latissimus dorsi|Medial lip — teres major',
    [
      ['Which nerve winds around the surgical neck?', 'Axillary nerve.'],
      ['Which muscle may lose power?', 'Deltoid, weakening shoulder abduction.'],
      ['Which nerve runs behind the medial epicondyle?', 'Ulnar nerve.'],
    ],
  );
  bone(
    'Radius',
    '3-4 3-5',
    'Disc-shaped head proximal|Wide wrist end distal|Styloid process lateral|Dorsal tubercle posterior',
    'Radial tuberosity — biceps brachii|Just above styloid — brachioradialis|Middle lateral shaft — pronator teres|Distal anterior shaft — pronator quadratus',
    [
      ['Which forearm bone lies on the thumb side?', 'Radius.'],
      ['Which part meets the capitulum?', 'The concave top of the radial head.'],
      ['Which carpal bones meet its distal surface?', 'Scaphoid and lunate.'],
    ],
  );
  bone(
    'Ulna',
    '3-4 3-5',
    'Large olecranon proximal|Trochlear notch anterior|Radial notch lateral|Small head distal',
    'Olecranon — triceps|Ulnar tuberosity — brachialis|Supinator crest — supinator|Medial olecranon — flexor carpi ulnaris',
    [
      ['Which notch receives the humeral trochlea?', 'Trochlear notch.'],
      ['What forms its lower lip?', 'Coronoid process.'],
      ['What forms the point of the elbow?', 'Olecranon.'],
    ],
  );
  topic(
    1,
    'Carpal bones · X-ray',
    '3-6',
    [
      [
        'How do you orient this film?',
        'Thumb marks radial side|Little finger marks ulnar side|Check the side marker before naming left or right',
      ],
      ['Proximal row, thumb to little finger?', 'Scaphoid|Lunate|Triquetrum|Pisiform'],
      ['Distal row in the same order?', 'Trapezium|Trapezoid|Capitate|Hamate'],
    ],
    [
      ['Which carpal articulates with the first metacarpal?', 'Trapezium.'],
      ['Which carpal lies over the triquetrum?', 'Pisiform.'],
      ['Which bone has a hook?', 'Hamate.'],
    ],
  );
  group = 'Lower limb';
  bone(
    'Hip bone',
    '3-8 3-9 3-10',
    'Iliac crest superior|Acetabulum lateral|Pubis anterior and medial|Greater sciatic notch posterior',
    'ASIS — sartorius|AIIS — straight head of rectus femoris|Ischial tuberosity — hamstrings|Between anterior and posterior gluteal lines — gluteus medius|Between anterior and inferior lines — gluteus minimus',
    [
      ['Which three bones meet at the acetabulum?', 'Ilium, ischium and pubis.'],
      ['What fits into it?', 'Head of femur.'],
      ['What rests on the chair when sitting upright?', 'Ischial tuberosities.'],
    ],
  );
  bone(
    'Femur',
    '3-11 3-12',
    'Head proximal and medial|Linea aspera posterior|Patellar surface anterior|Intercondylar fossa posterior',
    'Lesser trochanter — iliopsoas|Greater trochanter — gluteus medius and minimus|Gluteal tuberosity — gluteus maximus|Adductor tubercle — hamstring part of adductor magnus',
    [
      ['Which ridge runs down the back of the shaft?', 'Linea aspera.'],
      ['Name its two lips.', 'Medial and lateral.'],
      ['Which muscle inserts into the gluteal tuberosity?', 'Gluteus maximus.'],
    ],
  );
  bone(
    'Tibia',
    '3-13 3-14',
    'Expanded condyles superior|Sharp border and tuberosity anterior|Medial malleolus medial|Soleal line posterior',
    'Tibial tuberosity — quadriceps via patellar ligament|Upper medial surface — sartorius, gracilis, semitendinosus|Soleal line — soleus|Lateral surface — tibialis anterior',
    [
      ['Which bone bears most leg weight?', 'Tibia.'],
      ['What is the pes anserinus?', 'Combined insertion of sartorius, gracilis and semitendinosus.'],
      ['Which ankle prominence is tibial?', 'Medial malleolus.'],
    ],
  );
  bone(
    'Fibula',
    '3-15 3-16',
    'Head superior|Lateral malleolus inferior|Talar facet faces medially|Malleolar fossa behind facet',
    'Head — biceps femoris|Upper lateral shaft — fibularis longus|Lower lateral shaft — fibularis brevis|Upper posterior shaft — soleus',
    [
      ['Which nerve winds around the neck?', 'Common fibular (peroneal) nerve.'],
      ['What may follow injury?', 'Foot drop.'],
      ['Which joint receives the lateral malleolus?', 'Ankle joint.'],
    ],
  );
  bone(
    'Patella',
    '3-7',
    'Broad base superior|Apex inferior|Smooth articular surface posterior|Larger facet lateral',
    'Quadriceps tendon — base|Vastus medialis — medial border|Vastus lateralis — lateral border|Patellar ligament — apex to tibial tuberosity',
    [
      ['What type of bone is this?', 'Sesamoid bone in the quadriceps tendon.'],
      ['What does it articulate with?', 'Patellar surface of the femur.'],
      ['What movement does it assist?', 'Knee extension by improving the quadriceps lever arm.'],
    ],
  );
  items.at(-1).studyOnly = true;
  group = 'Axial';
  function axial(name, pages, identify, ask, answer, q, a, q2, a2) {
    topic(
      1,
      name,
      pages,
      [
        ['Identify its key features.', identify],
        [ask, answer],
      ],
      [
        [q, a],
        [q2, a2],
      ],
    );
  }
  axial(
    'Skull · cranial and facial bones',
    '3-17 3-19',
    '22 bones excluding auditory ossicles|8 cranial bones|14 facial bones',
    'Which bones are paired?',
    'Cranial — parietal and temporal|Facial — maxilla, zygomatic, nasal, lacrimal, palatine, inferior nasal concha',
    'Unpaired cranial bones?',
    'Frontal, ethmoid, sphenoid and occipital.',
    'Unpaired facial bones?',
    'Mandible and vomer.',
  );
  axial(
    'Skull sutures & fontanelles',
    '3-18 3-20',
    'Coronal — frontal to parietals|Sagittal — between parietals|Lambdoid — parietals to occipital',
    'Where are the main fontanelles?',
    'Anterior — bregma, diamond shaped|Posterior — lambda, triangular|Paired lateral — sphenoidal and mastoid',
    'When does the anterior one usually close?',
    'Around 18 months.',
    'And the posterior?',
    'Usually by 2–3 months.',
  );
  axial(
    'Pterion · lateral skull',
    '3-20',
    'H-shaped junction in temple|Frontal and parietal|Squamous temporal and greater wing of sphenoid',
    'What lies deep to the pterion?',
    'Anterior branch of middle meningeal artery|Dura mater',
    'What can follow a fracture here?',
    'Extradural haematoma from a torn artery.',
    'Where does blood collect?',
    'Between the skull and dura mater.',
  );
  axial(
    'Skull base · foramina',
    '4-1 4-2',
    'Foramen magnum in occipital bone|Paired occipital condyles beside it|Ovale and spinosum in greater wing of sphenoid',
    'Name the structures transmitted.',
    'Optic canal — II and ophthalmic artery|Superior orbital fissure — III, IV, V1, VI and superior ophthalmic vein|Rotundum — V2|Ovale — V3|Spinosum — middle meningeal vessels|Internal acoustic meatus — VII and VIII|Jugular foramen — IX, X, XI and venous drainage|Hypoglossal canal — XII',
    'What passes through foramen magnum?',
    'Lower medulla and meninges, vertebral arteries, spinal roots of XI.',
    'What passes through the carotid canal?',
    'Internal carotid artery and its sympathetic plexus.',
  );
  axial(
    'Mandible',
    '4-3',
    'U-shaped body and paired rami|Coronoid process anterior|Condylar process posterior|Mandibular foramen medial',
    'Which muscles attach to the ramus?',
    'Temporalis — coronoid process|Masseter — lateral surface and angle|Medial pterygoid — inner angle|Lateral pterygoid — neck',
    'What enters the mandibular foramen?',
    'Inferior alveolar nerve and vessels.',
    'What exits the mental foramen?',
    'Mental nerve and vessels.',
  );
  axial(
    'Sternum',
    '4-4',
    'Manubrium above|Body in middle|Xiphoid process below|Jugular notch superior',
    'Where is the sternal angle?',
    'Manubriosternal joint|Level of second costal cartilage|Approximately T4–T5 disc',
    'Why is the angle useful?',
    'It identifies rib 2 for counting intercostal spaces.',
    'Name two muscle attachments.',
    'Sternocleidomastoid on manubrium and pectoralis major on anterior sternum.',
  );
  axial(
    'Typical rib',
    '4-5 4-6',
    'Ribs 3–9|Two facets on head|Neck, tubercle, angle and shaft',
    'How do you side it?',
    'Head posterior and medial|Convex surface out|Costal groove below on inner surface',
    'Order of structures in the groove?',
    'Vein, artery, nerve from top to bottom.',
    'True, false and floating ribs?',
    'True 1–7. False 8–12, including floating 11–12.',
  );
  axial(
    'First rib',
    '4-7',
    'Shortest, broadest and most curved|Flattened above downwards|One facet on head|Scalene tubercle',
    'How do you side it?',
    'Head posterior|Grooved surface up|Concave border medial',
    'What attaches at the tubercle?',
    'Anterior scalene.',
    'What passes on each side?',
    'Subclavian vein in front, subclavian artery and lower trunk of brachial plexus behind.',
  );
  axial(
    'Second rib',
    '4-8',
    'Longer than first|Rough area on outer surface|Short posterior costal groove',
    'Which muscles attach?',
    'Serratus anterior on rough tuberosity|Posterior scalene|Serratus posterior superior',
    'How does its head differ from rib 1?',
    'It has two facets instead of one.',
    'Where does its cartilage meet the sternum?',
    'Sternal angle.',
  );
  axial(
    'Lower atypical ribs',
    '4-9',
    'Rib 10 typically has a single facet|Ribs 11 and 12 lack a neck and tubercle|Rib 12 lacks a distinct angle and costal groove',
    'What is special about ribs 11 and 12?',
    'Floating ribs|No anterior attachment to sternum|No costotransverse joints',
    'What is a cervical rib?',
    'An extra rib usually arising from C7.',
    'What could it compress?',
    'Lower brachial plexus or subclavian artery.',
  );
  axial(
    'Typical cervical vertebra',
    '4-10 4-11',
    'C3–C6|Transverse foramina|Small broad body|Large triangular vertebral foramen|Short bifid spine',
    'Contents of transverse foramen?',
    'Vertebral artery, usually C6 to C1|Vertebral veins|Sympathetic plexus',
    'What usually passes through C7 instead?',
    'Small vertebral veins, generally no vertebral artery.',
    'How do you orient the bone?',
    'Body anterior and spine posterior.',
  );
  axial(
    'Atlas · C1',
    '4-12 4-13',
    'Ring with anterior and posterior arches|Two lateral masses|No body or true spinous process',
    'What articulates above and below?',
    'Above — occipital condyles|Below — superior facets of axis|Anterior arch — dens',
    'What movement occurs at the atlanto-occipital joints?',
    'Mainly nodding.',
    'Which vessel crosses the posterior arch?',
    'Vertebral artery.',
  );
  axial(
    'Axis · C2',
    '4-12 4-13',
    'Dens projects upwards|Large superior articular facets|Stout bifid spine',
    'Name the atlantoaxial joints.',
    'One median synovial pivot joint|Two lateral plane synovial joints',
    'What holds the dens against the anterior arch?',
    'Transverse ligament of atlas.',
    'What is the main movement?',
    'Rotation, as when shaking the head.',
  );
  axial(
    'Vertebra prominens · C7',
    '4-12',
    'Long prominent spine|Usually not bifid|Small transverse foramina',
    'How does it differ from a typical cervical vertebra?',
    'Longer palpable spine|Transverse foramen usually transmits no vertebral artery',
    'What may a prominent costal element form?',
    'Cervical rib.',
    'What passes through the transverse foramen?',
    'Usually small veins.',
  );
  axial(
    'Thoracic vertebrae',
    '4-14 4-15',
    'Costal facets for ribs|Heart-shaped body|Circular vertebral foramen|Typical long spine directed down',
    'Distinguish atypical levels.',
    'T1 — full superior facet and inferior demifacet|T9 — often only superior demifacet|T10 — usually one full facet per side|T11 and T12 — no transverse costal facet',
    'What articulates with a typical transverse facet?',
    'Tubercle of the same-numbered rib.',
    'Which level resembles a lumbar vertebra below?',
    'T12.',
  );
  axial(
    'Lumbar vertebrae',
    '4-16 4-17',
    'Large kidney-shaped body|Triangular vertebral foramen|Short broad hatchet-shaped spine|Mammillary processes',
    'What identifies L5?',
    'Large body deeper anteriorly|Short thick transverse processes|Widely spaced inferior articular processes',
    'Why is the body so large?',
    'It transmits substantial weight.',
    'Which facets distinguish it from a thoracic vertebra?',
    'No costal facets.',
  );
  function muscle(name, pages, origin, insertion, nerve, action, q, a, q2, a2) {
    topic(
      2,
      name,
      pages,
      [
        ['Where does it originate?', origin],
        ['Where does it insert?', insertion],
        ['Nerve supply?', nerve],
        ['Main actions?', action],
      ],
      [
        [q, a],
        [q2, a2],
      ],
    );
  }
  group = 'Upper limb';
  muscle(
    'Pectoralis major',
    '4-19',
    'Medial half of clavicle|Sternum and costal cartilages 2–6|External oblique aponeurosis',
    'Lateral lip of bicipital groove',
    'Lateral and medial pectoral nerves (C5–T1)',
    'Adducts arm|Medially rotates arm|Clavicular head flexes arm',
    'Which fold does it form?',
    'Anterior axillary fold.',
    'What is unusual about its tendon?',
    'Two layers twist so the lowest fibres insert highest.',
  );
  muscle(
    'Pectoralis minor',
    '4-20',
    'Ribs 3–5 near their cartilages',
    'Medial border and upper surface of coracoid process',
    'Mainly medial pectoral nerve (C8–T1)|Lateral pectoral contribution',
    'Draws scapula forward and down|Stabilises scapula',
    'What lies superficial to it?',
    'Pectoralis major.',
    'Which artery does it divide into three parts?',
    'Axillary artery.',
  );
  muscle(
    'Biceps brachii',
    '5-1 3-5',
    'Short head — tip of coracoid|Long head — supraglenoid tubercle',
    'Radial tuberosity|Forearm fascia via bicipital aponeurosis',
    'Musculocutaneous nerve (C5–C6)',
    'Supinates forearm|Flexes elbow',
    'When is its supination most powerful?',
    'With the elbow flexed.',
    'Which tendon runs in the bicipital groove?',
    'Long head.',
  );
  muscle(
    'Coracobrachialis',
    '5-1',
    'Coracoid tip with short head of biceps',
    'Middle third of medial humerus',
    'Musculocutaneous nerve (C5–C7)',
    'Flexes arm|Adducts arm',
    'Which nerve pierces this muscle?',
    'Musculocutaneous nerve.',
    'Which head of biceps shares its origin?',
    'Short head.',
  );
  muscle(
    'Brachialis',
    '5-1 3-5',
    'Lower half of anterior humerus',
    'Coronoid process and ulnar tuberosity',
    'Mainly musculocutaneous nerve|Radial nerve to lateral part',
    'Flexes elbow in all forearm positions',
    'Why is flexion independent of pronation?',
    'It inserts on the ulna.',
    'Which larger muscle covers it?',
    'Biceps brachii.',
  );
  muscle(
    'Triceps brachii',
    '5-2',
    'Long head — infraglenoid tubercle|Lateral head — posterior humerus above radial groove|Medial head — posterior humerus below radial groove',
    'Olecranon of ulna',
    'Radial nerve, mainly C7–C8',
    'Extends elbow|Long head helps extend and adduct arm',
    'Which head crosses the shoulder?',
    'Long head.',
    'What travels in the radial groove?',
    'Radial nerve and profunda brachii artery.',
  );
  muscle(
    'Brachioradialis',
    '5-3',
    'Upper two-thirds of lateral supracondylar ridge',
    'Lateral distal radius, just above styloid',
    'Radial nerve (C5–C6)',
    'Flexes elbow|Returns forearm towards neutral rotation',
    'Strongest in what position?',
    'Midway between pronation and supination.',
    'Which border of the cubital fossa?',
    'Lateral border.',
  );
  muscle(
    'Pronator teres',
    '5-4',
    'Humeral head — medial epicondyle|Ulnar head — coronoid process',
    'Middle third of lateral radius',
    'Median nerve (C6–C7)',
    'Pronates forearm|Assists elbow flexion',
    'Which nerve passes between its heads?',
    'Median nerve.',
    'Which border of the cubital fossa?',
    'Medial border.',
  );
  muscle(
    'Deltoid',
    '5-5',
    'Lateral third of clavicle|Acromion|Spine of scapula',
    'Deltoid tuberosity of humerus',
    'Axillary nerve (C5–C6)',
    'Middle fibres abduct arm from about 15° to 90°|Anterior fibres flex and rotate medially|Posterior fibres extend and rotate laterally',
    'Who initiates abduction?',
    'Supraspinatus.',
    'Why can surgical neck fracture weaken abduction?',
    'Axillary nerve runs around the surgical neck.',
  );
  group = 'Lower limb';
  muscle(
    'Rectus femoris',
    '5-10',
    'Straight head — AIIS|Reflected head — above acetabulum',
    'Base of patella via quadriceps tendon|Then tibial tuberosity via patellar ligament',
    'Femoral nerve (L2–L4)',
    'Flexes hip|Extends knee',
    'Which quadriceps head crosses two joints?',
    'Rectus femoris.',
    'Which are the other three heads?',
    'Vastus medialis, lateralis and intermedius.',
  );
  muscle(
    'Vastus medialis',
    '5-10',
    'Lower intertrochanteric line|Medial lip of linea aspera|Medial supracondylar line',
    'Base and medial border of patella|Tibial tuberosity via patellar ligament',
    'Femoral nerve (L2–L4)',
    'Extends knee|Helps stabilise patella medially',
    'Which side of the patella receives it?',
    'Medial.',
    'Does it flex the hip?',
    'No, it arises on the femur.',
  );
  muscle(
    'Vastus lateralis',
    '5-10',
    'Greater trochanter|Upper intertrochanteric line|Lateral lip of linea aspera',
    'Base and lateral border of patella|Tibial tuberosity via patellar ligament',
    'Femoral nerve (L2–L4)',
    'Extends knee',
    'Which side of the patella receives it?',
    'Lateral.',
    'What common tendon transmits its pull?',
    'Quadriceps tendon.',
  );
  muscle(
    'Vastus intermedius',
    '5-10',
    'Anterior and lateral surfaces of femoral shaft',
    'Base of patella|Tibial tuberosity via patellar ligament',
    'Femoral nerve (L2–L4)',
    'Extends knee',
    'Which muscle covers it?',
    'Rectus femoris.',
    'Does it cross the hip?',
    'No.',
  );
  muscle(
    'Sartorius',
    '5-11',
    'ASIS and notch below',
    'Upper medial tibia via pes anserinus',
    'Femoral nerve (L2–L3)',
    'Flexes hip and knee|Abducts and laterally rotates thigh',
    'Which muscle is the longest in the body?',
    'Sartorius.',
    'Which two tendons join it?',
    'Gracilis and semitendinosus.',
  );
  muscle(
    'Gracilis',
    '5-11',
    'Body and inferior ramus of pubis',
    'Upper medial tibia via pes anserinus',
    'Anterior division of obturator nerve (L2–L3)',
    'Adducts thigh|Flexes and medially rotates flexed leg',
    'Which adductor crosses the knee?',
    'Gracilis.',
    'Between which tendons does it insert?',
    'Sartorius and semitendinosus.',
  );
  muscle(
    'Gluteus maximus',
    '5-12',
    'Ilium behind posterior gluteal line|Dorsal sacrum and coccyx|Sacrotuberous ligament',
    'Mainly iliotibial tract|Deep fibres to gluteal tuberosity',
    'Inferior gluteal nerve (L5–S2)',
    'Extends hip|Laterally rotates thigh',
    'When is it especially active?',
    'Rising from sitting and climbing stairs.',
    'Where do most fibres insert?',
    'Iliotibial tract.',
  );
  muscle(
    'Gluteus medius',
    '5-12',
    'Ilium between anterior and posterior gluteal lines',
    'Lateral surface of greater trochanter',
    'Superior gluteal nerve (L4–S1)',
    'Abducts hip|Keeps pelvis level in single-leg stance',
    'What is a positive Trendelenburg sign?',
    'Pelvis drops on the unsupported side.',
    'Which side is weak?',
    'Abductors of the supporting hip.',
  );
  muscle(
    'Biceps femoris',
    '5-13',
    'Long head — ischial tuberosity|Short head — lateral lip of linea aspera and lateral supracondylar line',
    'Head of fibula',
    'Long head — tibial division of sciatic nerve|Short head — common fibular division',
    'Flexes knee|Laterally rotates flexed leg|Long head extends hip',
    'Which head is not a true hamstring?',
    'Short head.',
    'Why?',
    'It starts on the femur, crosses only the knee and has a different nerve supply.',
  );
  muscle(
    'Semitendinosus',
    '5-13',
    'Ischial tuberosity with long head of biceps femoris',
    'Upper medial tibia via pes anserinus',
    'Tibial division of sciatic nerve (L5–S2)',
    'Extends hip|Flexes knee|Medially rotates flexed leg',
    'What is its distal feature?',
    'Long cord-like tendon.',
    'What other muscles form the pes anserinus?',
    'Sartorius and gracilis.',
  );
  muscle(
    'Semimembranosus',
    '5-13',
    'Upper lateral facet of ischial tuberosity',
    'Posterior surface of medial tibial condyle',
    'Tibial division of sciatic nerve (L5–S2)',
    'Extends hip|Flexes knee|Medially rotates flexed leg',
    'Does it join the pes anserinus?',
    'No. It inserts behind the medial condyle.',
    'Which ligament receives its expansion?',
    'Oblique popliteal ligament.',
  );
  muscle(
    'Gastrocnemius',
    '5-14',
    'Medial head — above medial femoral condyle|Lateral head — lateral femoral condyle',
    'Posterior calcaneus via calcaneal tendon',
    'Tibial nerve (S1–S2)',
    'Plantarflexes ankle|Flexes knee',
    'When does it act most effectively at the ankle?',
    'With the knee extended.',
    'What other major muscle joins the Achilles tendon?',
    'Soleus.',
  );
  muscle(
    'Soleus',
    '5-14',
    'Head and upper posterior fibula|Soleal line and medial border of tibia|Tendinous arch between bones',
    'Posterior calcaneus via calcaneal tendon',
    'Tibial nerve (S1–S2)',
    'Plantarflexes ankle even with knee flexed|Steadies leg when standing',
    'Why can it act with the knee bent?',
    'It does not cross the knee.',
    'Which nerve passes deep to the arch?',
    'Tibial nerve.',
  );
  group = 'Head & neck';
  muscle(
    'Trapezius',
    '5-6',
    'Medial superior nuchal line and external occipital protuberance|Ligamentum nuchae|Spines C7–T12',
    'Lateral third of clavicle|Acromion and spine of scapula',
    'Motor — spinal accessory nerve (XI)|Proprioception — C3–C4',
    'Upper fibres elevate scapula|Middle fibres retract|Lower fibres depress|Upper and lower fibres rotate scapula upwards',
    'How do you test it?',
    'Shrug shoulders against resistance.',
    'Which other muscle receives XI?',
    'Sternocleidomastoid.',
  );
  muscle(
    'Sternocleidomastoid',
    '5-7',
    'Sternal head — front of manubrium|Clavicular head — medial third of clavicle',
    'Mastoid process|Lateral half of superior nuchal line',
    'Motor — accessory nerve (XI)|Proprioception — C2–C3',
    'Tilts head to same side|Turns face to opposite side|Both together flex neck',
    'Which muscle turns the face left?',
    'Right sternocleidomastoid.',
    'What does it divide the neck into?',
    'Anterior and posterior triangles.',
  );
  muscle(
    'Masseter',
    '5-8',
    'Zygomatic arch',
    'Lateral ramus and angle of mandible',
    'Masseteric nerve from mandibular division of V',
    'Elevates mandible|Superficial fibres assist protrusion',
    'How can it be felt?',
    'Clench teeth and palpate just above mandibular angle.',
    'Is it supplied by facial nerve?',
    'No, it is a muscle of mastication supplied by V3.',
  );
  items.at(-1).studyOnly = true;
  muscle(
    'Orbicularis oculi',
    '5-8',
    'Medial orbital margin|Medial palpebral ligament|Lacrimal bone',
    'Skin around orbit and eyelids|Lateral palpebral raphe',
    'Temporal and zygomatic branches of facial nerve (VII)',
    'Palpebral part closes eyelids gently|Orbital part closes them tightly',
    'Which part helps blinking?',
    'Palpebral part.',
    'Which nerve closes the eye in the corneal reflex?',
    'Facial nerve.',
  );
  items.at(-1).studyOnly = true;
  muscle(
    'Orbicularis oris',
    '5-8',
    'Maxilla and mandible near midline|Fibres joining at the mouth angles',
    'Skin and mucosa of lips',
    'Buccal and marginal mandibular branches of facial nerve (VII)',
    'Closes lips|Purses and protrudes lips',
    'How do you test it?',
    'Ask the person to purse the lips.',
    'What may happen in facial palsy?',
    'Difficulty whistling and retaining fluids in the mouth.',
  );
  items.at(-1).studyOnly = true;
  group = 'Abdomen';
  muscle(
    'External oblique',
    '5-9',
    'Outer surfaces of lower eight ribs',
    'Anterior half of iliac crest|Linea alba|Pubic tubercle and crest',
    'T7–T11 thoracoabdominal nerves|Subcostal nerve T12',
    'Compresses abdomen|Flexes trunk|Rotates trunk to opposite side',
    'Direction of fibres?',
    'Mostly down and medially.',
    'What forms the inguinal ligament?',
    'Rolled lower border of the external oblique aponeurosis.',
  );
  muscle(
    'Internal oblique',
    '5-9',
    'Lateral two-thirds of inguinal ligament|Anterior two-thirds of iliac crest|Thoracolumbar fascia',
    'Lower three ribs|Linea alba|Pubic crest and pecten pubis via conjoint tendon',
    'Lower thoracic nerves (T7–T12)|Iliohypogastric and ilioinguinal nerves (L1)',
    'Compresses abdomen|Flexes trunk|Rotates trunk to same side',
    'Which muscles turn the trunk to the right?',
    'Right internal oblique and left external oblique.',
    'Which other muscle contributes to the conjoint tendon?',
    'Transversus abdominis.',
  );
  muscle(
    'Rectus abdominis',
    '5-9',
    'Pubic crest|Pubic symphysis',
    'Costal cartilages 5–7|Xiphoid process',
    'Lower thoracic nerves (T7–T12)',
    'Flexes trunk|Compresses abdominal contents',
    'What separates the two muscles?',
    'Linea alba.',
    'What divides each muscle into segments?',
    'Tendinous intersections.',
  );
  group = 'Upper limb';
  function nerve(name, pages, roots, muscles, clinical, q, a, q2, a2) {
    topic(
      3,
      name,
      pages,
      [
        ['Root value and origin?', roots],
        ['Which muscles does it supply?', muscles],
        ['Effects of a proximal lesion?', clinical],
      ],
      [
        [q, a],
        [q2, a2],
      ],
    );
  }
  nerve(
    'Radial nerve',
    '5-18 5-16 5-20 6-1',
    'C5–T1|Posterior cord of brachial plexus',
    'Triceps and anconeus|Brachioradialis|Wrist and finger extensors|Supinator|Lateral part of brachialis',
    'Wrist drop|Weak finger extension at knuckles|Reduced sensation over first dorsal web space',
    'What accompanies it in the radial groove?',
    'Profunda brachii artery.',
    'What are its terminal branches?',
    'Superficial sensory and deep motor branches.',
  );
  nerve(
    'Median nerve',
    '5-17 5-16 5-20 6-1',
    'C5–T1|Lateral and medial cords',
    'Forearm flexors except flexor carpi ulnaris and medial half of deep finger flexor|Pronator teres and quadratus|Lateral two lumbricals|Opponens pollicis and abductor pollicis brevis',
    'Weak pronation|Weak thumb opposition|Thenar wasting over time|Sensory loss over lateral 3½ digits on palm side',
    'Which tunnel does it pass through at the wrist?',
    'Carpal tunnel.',
    'How do you test thumb opposition?',
    'Touch the thumb pad to the little finger pad.',
  );
  nerve(
    'Ulnar nerve',
    '5-17 5-16 5-20 6-1',
    'C8–T1|Medial cord',
    'Flexor carpi ulnaris|Medial half of flexor digitorum profundus|All interossei|Medial two lumbricals|Adductor pollicis and hypothenar muscles',
    'Weak finger abduction and adduction|Hypothenar wasting|Reduced sensation in medial 1½ digits|Clawing may occur, often greater after distal injury',
    'Which bony point does it pass behind?',
    'Medial epicondyle of humerus.',
    'How do you test interossei?',
    'Spread fingers against resistance or grip paper between them.',
  );
  nerve(
    'Musculocutaneous nerve',
    '5-19 5-1 6-1',
    'C5–C7|Lateral cord',
    'Coracobrachialis|Biceps brachii|Most of brachialis',
    'Weak elbow flexion|Weak supination|Reduced lateral forearm sensation',
    'What does it pierce?',
    'Coracobrachialis.',
    'What is its terminal sensory branch?',
    'Lateral cutaneous nerve of forearm.',
  );
  nerve(
    'Axillary nerve',
    '5-19 5-5',
    'C5–C6|Posterior cord',
    'Deltoid|Teres minor',
    'Weak abduction from 15° to 90°|Flattened shoulder contour|Reduced sensation over lateral shoulder',
    'Where is it vulnerable?',
    'Surgical neck of humerus or shoulder dislocation.',
    'Which space does it traverse?',
    'Quadrangular space with posterior circumflex humeral vessels.',
  );
  group = 'Lower limb';
  nerve(
    'Femoral nerve',
    '6-3',
    'L2–L4|Posterior divisions of lumbar plexus roots',
    'Iliacus|Sartorius|Quadriceps femoris|Usually pectineus',
    'Loss of knee extension|Weaker hip flexion|Reduced knee jerk|Sensory loss over anterior thigh and medial leg',
    'Name its cutaneous branches.',
    'Intermediate and medial cutaneous nerves of thigh and saphenous nerve.',
    'Where does the saphenous nerve supply skin?',
    'Medial leg and medial border of the foot.',
  );
  nerve(
    'Sciatic nerve',
    '6-4',
    'L4–S3|Sacral plexus',
    'Semitendinosus and semimembranosus|Both heads of biceps femoris|Hamstring part of adductor magnus|Leg and foot muscles through terminal branches',
    'Weak knee flexion|Foot drop and loss of plantarflexion|Most sensation below knee lost except medial strip',
    'What are its terminal branches?',
    'Tibial and common fibular nerves.',
    'Which head of biceps femoris gets the common fibular division?',
    'Short head.',
  );
  nerve(
    'Tibial nerve',
    '6-5 6-4',
    'L4–S3|Tibial division of sciatic nerve',
    'Gastrocnemius and soleus|Plantaris and popliteus|Tibialis posterior|Long toe flexors|Sole muscles via plantar nerves',
    'Loss of plantarflexion|Weak inversion|Cannot stand on tiptoes on affected side|Reduced sole sensation',
    'Name the terminal branches.',
    'Medial and lateral plantar nerves.',
    'Which reflex may disappear?',
    'Ankle jerk.',
  );
  nerve(
    'Common fibular nerve',
    '6-6 6-4',
    'L4–S2|Common peroneal division of sciatic nerve',
    'Deep branch — tibialis anterior and long toe extensors|Superficial branch — fibularis longus and brevis|Fibularis tertius via deep branch',
    'Foot drop|Loss of eversion|Weak toe extension|Sensory loss over much of dorsum of foot',
    'Where is it most exposed?',
    'Around the fibular neck.',
    'Which branch supplies the first dorsal web space?',
    'Deep fibular nerve.',
  );
  group = 'Head & neck';
  function cranial(name, pages, components, branches, clinical, viva) {
    topic(
      3,
      name,
      pages,
      [
        ['Functional components and nuclei?', components],
        ['Branches or distribution?', branches],
        ['Features of a lesion?', clinical],
      ],
      viva,
    );
  }
  cranial(
    'Facial nerve · VII',
    '6-8 6-12',
    'SVE — facial motor nucleus, facial expression|GVE — superior salivatory nucleus, glands|SVA — solitary nucleus, taste|GSA — spinal trigeminal nucleus, part of external ear',
    'Greater petrosal nerve|Nerve to stapedius|Chorda tympani|Terminal branches — temporal, zygomatic, buccal, marginal mandibular, cervical',
    'Peripheral palsy weakens entire same-side face|Cannot close eye firmly|Mouth pulled towards healthy side|Taste loss if lesion is proximal to chorda tympani',
    [
      [
        'What does chorda tympani carry?',
        'Taste from anterior two-thirds of tongue and secretomotor fibres to submandibular and sublingual glands.',
      ],
      ['Why can the patient hear sounds too loudly?', 'Stapedius paralysis if its branch is involved.'],
      [
        'Is the forehead weak in a unilateral cortical lesion?',
        'Generally spared because the upper face has bilateral cortical input.',
      ],
    ],
  );
  cranial(
    'Vagus nerve · X',
    '6-9 6-11 6-10',
    'SVE — nucleus ambiguus, palate, pharynx and larynx|GVE — dorsal motor nucleus, parasympathetic supply|GVA — solitary nucleus, visceral sensation|SVA — solitary nucleus, taste near epiglottis|GSA — spinal trigeminal nucleus, external ear',
    'Pharyngeal branches|Superior laryngeal nerve|Recurrent laryngeal nerve|Cardiac branches',
    'Hoarse voice|Ipsilateral palatal droop|Uvula deviates away from lesion|Weak gag response',
    [
      ['Which nerve carries the motor limb of the gag reflex?', 'Vagus. Sensory limb is glossopharyngeal.'],
      ['Which nerve supplies cricothyroid?', 'External branch of superior laryngeal nerve.'],
      ['How does X leave the skull?', 'Jugular foramen with IX and XI.'],
    ],
  );
  cranial(
    'Hypoglossal nerve · XII',
    '6-10 6-12 6-11',
    'GSE — general somatic motor|Hypoglossal nucleus in medulla',
    'All intrinsic tongue muscles|Genioglossus, hyoglossus and styloglossus|Exception — palatoglossus supplied by X',
    'Lower motor neuron lesion — protruded tongue points towards lesion|Atrophy and fasciculations may occur|Unilateral upper motor neuron lesion — tongue points away from cortical lesion',
    [
      ['Which muscle protrudes the tongue?', 'Genioglossus.'],
      ['Why does the tongue deviate?', 'The intact genioglossus pushes it towards the weak side.'],
      ['Which canal transmits XII?', 'Hypoglossal canal.'],
    ],
  );
  cranial(
    'Oculomotor nerve · III',
    '6-11',
    'GSE — oculomotor nucleus|GVE — Edinger–Westphal nucleus',
    'Superior and inferior divisions|Most extraocular muscles and levator palpebrae superioris|Parasympathetic fibres reach ciliary ganglion',
    'Ptosis|Eye down and out|Dilated pupil if parasympathetic fibres involved',
    [
      ['Why down and out?', 'Lateral rectus and superior oblique remain active.'],
      ['Why ptosis?', 'Loss of levator palpebrae superioris.'],
    ],
  );
  cranial(
    'Trochlear nerve · IV',
    '6-11',
    'GSE — trochlear nucleus in midbrain',
    'Superior oblique muscle',
    'Vertical diplopia|Difficulty looking down with eye adducted',
    [
      ['Which muscle depresses the adducted eye?', 'Superior oblique.'],
      ['When is this noticeable?', 'Reading or walking downstairs.'],
    ],
  );
  cranial(
    'Trigeminal nerve · V',
    '6-11',
    'GSA — principal sensory, spinal and mesencephalic trigeminal nuclei|SVE — motor nucleus of V',
    'V1 ophthalmic — sensory|V2 maxillary — sensory|V3 mandibular — mixed, including muscles of mastication',
    'Loss of facial sensation|Weak mastication|Jaw deviates towards weak side on opening|Corneal reflex sensory limb impaired with V1 lesion',
    [
      ['Which divisions commonly have trigeminal neuralgia?', 'Maxillary and mandibular.'],
      ['What is the motor limb of the corneal reflex?', 'VII via orbicularis oculi.'],
    ],
  );
  cranial(
    'Abducens nerve · VI',
    '6-11',
    'GSE — abducens nucleus in pons',
    'Lateral rectus muscle',
    'Medial squint|Horizontal diplopia|Failure to abduct affected eye',
    [
      ['Which muscle pulls the eye medially?', 'Medial rectus supplied by III.'],
      ['When does diplopia worsen?', 'Looking towards the affected side.'],
    ],
  );
  cranial(
    'Glossopharyngeal nerve · IX',
    '6-11',
    'SVE — nucleus ambiguus|GVE — inferior salivatory nucleus|GVA and SVA — solitary nucleus|GSA — spinal trigeminal nucleus',
    'Stylopharyngeus|Taste and sensation from posterior third of tongue|Carotid sinus branch|Parasympathetic supply to parotid via otic ganglion',
    'Impaired sensory limb of gag reflex|Reduced taste and general sensation in posterior third of tongue',
    [
      [
        'Which nerve carries taste from the anterior two-thirds?',
        'VII via chorda tympani, except circumvallate papillae.',
      ],
      ['What does the carotid sinus monitor?', 'Arterial pressure.'],
    ],
  );
  return items;
})();
