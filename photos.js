// Visible Human Project and Wikimedia Commons. See media/PHOTOS.txt. Regional photos are for
// orientation only. Never use a draft label as an identification question.
window.photos = (() => {
  const result = {};
  function section(file, level, names, specific = false) {
    const src = 'photos/f-photo-' + file + '.webp';
    const url = 'https://github.com/anaba5is/anatomy-studio/blob/b5cb951573f5297adf17aeb759814ad8765ce172/public/sections/f-photo-' + file + '.webp';
    for (const name of names.split('|')) {
      result[name] = {
        src, url, kind: 'Photo',
        caption: 'Specimen photo · ' + level + (specific ? '' : ' · regional view'),
        source: 'U.S. National Library of Medicine · Visible Human',
      };
    }
  }
  section('097', 'Left clavicle', 'Clavicle', true);
  section('102', 'Left scapula', 'Scapula', true);
  section('102', 'Left humerus', 'Humerus', true);
  section('031', 'Forearms beside abdomen', 'Radius|Ulna|Brachioradialis|Pronator teres');
  section('017', 'Wrist and hand', 'Carpal bones · X-ray');
  section('001', 'Left hip bone', 'Hip bone', true);
  section('s1860', 'Left femur', 'Femur', true);
  section('s1130', 'Cranium and maxilla', 'Skull · cranial and facial bones');
  section('s1090', 'Adult cranium', 'Skull sutures & fontanelles|Pterion · lateral skull');
  section('s1150', 'Skull base', 'Skull base · foramina');
  section('s1195', 'Mandible', 'Mandible', true);
  section('091', 'Sternum', 'Sternum', true);
  section('088', 'Left fifth rib', 'Typical rib', true);
  section('102', 'Left first rib', 'First rib', true);
  section('100', 'Left second rib', 'Second rib', true);
  section('045', 'Left twelfth rib', 'Lower atypical ribs', true);
  section('s1215', 'C4', 'Typical cervical vertebra', true);
  section('s1165', 'Atlas', 'Atlas · C1', true);
  section('s1185', 'Axis', 'Axis · C2', true);
  section('105', 'C7', 'Vertebra prominens · C7', true);
  section('081', 'T6', 'Thoracic vertebrae', true);
  section('033', 'L3', 'Lumbar vertebrae', true);
  section('092', 'Left pectoralis major', 'Pectoralis major', true);
  section('094', 'Anterior chest wall', 'Pectoralis minor');
  section('086', 'Upper arms beside chest', 'Biceps brachii|Coracobrachialis|Triceps brachii');
  section('078', 'Arm beside chest', 'Brachialis');
  section('096', 'Shoulder', 'Deltoid');
  section('s1880', 'Gluteal region', 'Gluteus maximus');
  section('005', 'Pelvis', 'Gluteus medius');
  section('098', 'Left trapezius', 'Trapezius', true);
  section('s1220', 'Neck', 'Sternocleidomastoid');
  section('s1175', 'Jaw', 'Masseter');
  section('s1110', 'Orbit', 'Orbicularis oculi');
  section('s1190', 'Mouth', 'Orbicularis oris');
  section('037', 'Left external oblique', 'External oblique', true);
  section('028', 'Left internal oblique', 'Internal oblique', true);
  section('056', 'Left rectus abdominis', 'Rectus abdominis', true);
  section('s1120', 'Orbit', 'Eye · orbit & optic nerve|Eye · extraocular muscles');
  section('s1125', 'Posterior cranial fossa', 'Inferior brain & brainstem');
  section('s1135', 'Posterior cranial fossa', 'Pons · facial colliculus');
  section('s1090', 'Axial brain section', 'Horizontal brain · basal nuclei|Coronal brain sections & ventricles');
  section('s1860', 'Hip', 'Hip joint');

  function labelled(file, original, view, names) {
    for (const name of names.split('|')) {
      result[name] = {
        src: 'photos/' + file + '.webp',
        url: 'https://commons.wikimedia.org/wiki/File:' + original,
        kind: 'Photo',
        caption: 'Labelled specimen · ' + view,
        source: 'Anatomist90 · Wikimedia Commons · CC BY-SA 3.0',
      };
    }
  }
  labelled('tibia-fibula', 'Slide16C.JPG', 'Tibia and fibula', 'Tibia|Fibula');
  labelled('patella', 'Slide14AA.JPG', 'Patella, anterior surface', 'Patella');
  labelled('anterior-thigh', 'Slide10WWWW.JPG', 'Anterior thigh dissection', 'Rectus femoris|Vastus medialis|Vastus lateralis|Vastus intermedius|Sartorius|Gracilis');
  labelled('thigh-section', 'Slide11C.JPG', 'Thigh cross-section, posterior at top', 'Biceps femoris|Semitendinosus|Semimembranosus');
  labelled('calf', 'Gastrocnemius_muscle_1.jpg', 'Gastrocnemius and soleus', 'Gastrocnemius|Soleus');
  return result;
})();
