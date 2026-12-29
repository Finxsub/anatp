// Visible Human Project. See media/PHOTOS.txt. Regional photos are for
// orientation only. Never use a draft label as an identification question.
window.photos = (() => {
  const result = {};
  function section(file, level, names, point) {
    const reduced = file.startsWith('leg-');
    const src = 'photos/' + (reduced ? file : 'f-photo-' + file) + '.webp';
    const url = reduced
      ? 'https://github.com/snovakow/VisibleHuman/tree/5ba1deeff2b595dfa73ea71cc6428a74d5c5020f/public/volume'
      : 'https://github.com/anaba5is/anatomy-studio/blob/b5cb951573f5297adf17aeb759814ad8765ce172/public/sections/f-photo-' + file + '.webp';
    for (const name of names.split('|')) {
      result[name] = {
        src, url, kind: 'Photo',
        caption: 'Specimen photo · ' + level + (point ? ' · draft marker' : ' · regional view') +
          (reduced ? ' · low resolution' : ''),
        source: 'U.S. National Library of Medicine · Visible Human',
        pins: point ? [[...point, level + ' (approx.)']] : [],
      };
    }
  }
  section('097', 'Left clavicle', 'Clavicle', [55.1, 42.1]);
  section('102', 'Left scapula', 'Scapula', [75.2, 68.6]);
  section('102', 'Left humerus', 'Humerus', [86.3, 57.1]);
  section('031', 'Forearms beside abdomen', 'Radius|Ulna|Brachioradialis|Pronator teres');
  section('017', 'Wrist and hand', 'Carpal bones · X-ray');
  section('001', 'Left hip bone', 'Hip bone', [64.6, 62.1]);
  section('s1860', 'Left femur', 'Femur', [71.5, 47.1]);
  section('leg-328', 'Proximal leg', 'Tibia|Fibula|Gastrocnemius');
  section('leg-304', 'Knees', 'Patella');
  section('s1130', 'Cranium and maxilla', 'Skull · cranial and facial bones');
  section('s1090', 'Adult cranium', 'Skull sutures & fontanelles|Pterion · lateral skull');
  section('s1150', 'Skull base', 'Skull base · foramina');
  section('s1195', 'Mandible', 'Mandible', [41.4, 29.3]);
  section('091', 'Sternum', 'Sternum', [44.7, 40]);
  section('088', 'Left fifth rib', 'Typical rib', [69, 78.2]);
  section('102', 'Left first rib', 'First rib', [58.1, 61.4]);
  section('100', 'Left second rib', 'Second rib', [57.2, 67.9]);
  section('045', 'Left twelfth rib', 'Lower atypical ribs', [64.1, 78.9]);
  section('s1215', 'C4', 'Typical cervical vertebra', [52.3, 54.3]);
  section('s1165', 'Atlas', 'Atlas · C1', [43.5, 50]);
  section('s1185', 'Axis', 'Axis · C2', [47.7, 48.2]);
  section('105', 'C7', 'Vertebra prominens · C7', [48.1, 65.7]);
  section('081', 'T6', 'Thoracic vertebrae', [49.1, 71.4]);
  section('033', 'L3', 'Lumbar vertebrae', [49.8, 65.7]);
  section('092', 'Left pectoralis major', 'Pectoralis major', [61.3, 33.9]);
  section('094', 'Anterior chest wall', 'Pectoralis minor');
  section('086', 'Upper arms beside chest', 'Biceps brachii|Coracobrachialis|Triceps brachii');
  section('078', 'Arm beside chest', 'Brachialis');
  section('096', 'Shoulder', 'Deltoid');
  section('leg-262', 'Mid-thigh', 'Rectus femoris|Vastus medialis|Vastus lateralis|Vastus intermedius|Sartorius|Gracilis');
  section('s1880', 'Gluteal region', 'Gluteus maximus');
  section('005', 'Pelvis', 'Gluteus medius');
  section('leg-246', 'Upper thigh', 'Biceps femoris|Semitendinosus|Semimembranosus');
  section('leg-342', 'Calf', 'Soleus');
  section('098', 'Left trapezius', 'Trapezius', [59.3, 87.9]);
  section('s1220', 'Neck', 'Sternocleidomastoid');
  section('s1175', 'Jaw', 'Masseter');
  section('s1110', 'Orbit', 'Orbicularis oculi');
  section('s1190', 'Mouth', 'Orbicularis oris');
  section('037', 'Left external oblique', 'External oblique', [80.3, 57.1]);
  section('028', 'Left internal oblique', 'Internal oblique', [81.2, 45.7]);
  section('056', 'Left rectus abdominis', 'Rectus abdominis', [56.5, 23.6]);
  section('s1120', 'Orbit', 'Eye · orbit & optic nerve|Eye · extraocular muscles');
  section('s1125', 'Posterior cranial fossa', 'Inferior brain & brainstem');
  section('s1135', 'Posterior cranial fossa', 'Pons · facial colliculus');
  section('s1090', 'Axial brain section', 'Horizontal brain · basal nuclei|Coronal brain sections & ventricles');
  section('s1860', 'Hip', 'Hip joint');
  return result;
})();
