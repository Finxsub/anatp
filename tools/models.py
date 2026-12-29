"""Pack Z-Anatomy meshes for static illustrations. See docs/maintenance.md."""

from array import array
from base64 import b64encode
import json
from pathlib import Path
import subprocess
import sys

SITE = Path(__file__).resolve().parents[1] / "site"
folder = Path(sys.argv[1])
topics = json.loads(subprocess.check_output([
    "node", "-e", "global.window=global;require('./limbs.js');console.log(JSON.stringify(limbs))"
], cwd=SITE))


def left(names):
    return [s + ".l" for s in names.split(",")]


wrist = left("Scaphoid,Lunate,Triquetrum,Pisiform,Trapezium,Trapezoid,Capitate,Hamate".replace(",", " bone,") + " bone")
skull = ["Frontal bone", "Occipital bone", "Sphenoid bone", "Ethmoid bone", "Vomer"]
for side in (".l", ".r"):
    skull += [bone + side for bone in [
        "Temporal bone", "Parietal bone", "Zygomatic bone", "Nasal bone", "Maxilla",
        "Lacrimal bone", "Palatine bone", "Inferior nasal concha bone",
    ]]
sternum = ["Manubrium of sternum", "Body of sternum", "Xiphoid process"]
ribs = left("First rib,Second rib,Third rib,Fourth rib,Fifth rib,Sixth rib,Seventh rib,Eighth rib,Ninth rib,Tenth rib,Eleventh rib,Twelfth rib")
spine = ["Atlas (C1)", "Axis (C2)"] + [
    f"Vertebra {region}{index}" for region, start, stop in [("C", 3, 7), ("T", 1, 12), ("L", 1, 5)]
    for index in range(start, stop + 1)
]
special = {
    "Carpal bones · X-ray": wrist,
    "Skull · cranial and facial bones": skull + ["Mandible"],
    "Skull sutures & fontanelles": skull,
    "Pterion · lateral skull": skull,
    "Skull base · foramina": skull,
    "Mandible": ["Mandible"],
    "Sternum": sternum,
    "Typical rib": ["Sixth rib.l"],
    "Lower atypical ribs": ribs[9:],
    "Typical cervical vertebra": ["Vertebra C4"],
    "Atlas · C1": [spine[0]],
    "Axis · C2": [spine[1]],
    "Vertebra prominens · C7": ["Vertebra C7"],
    "Thoracic vertebrae": ["Vertebra T6"],
    "Lumbar vertebrae": ["Vertebra L3"],
}
context = {
    "arm": left("Clavicle,Scapula,Humerus,Radius,Ulna") + wrist,
    "leg": left("Hip bone,Femur,Patella,Tibia,Fibula,Talus,Calcaneus") + ["Sacrum"],
    "torso": ribs + sternum + spine + ["Sacrum", "Hip bone.l", "Clavicle.l", "Scapula.l", "Humerus.l"],
    "head": skull + ["Mandible"] + spine[:7] + ["Clavicle.l"] + sternum,
}
models = {}
names = sorted(p.stem for p in folder.glob("*.l.obj"))
for t in topics:
    if t["ch"] not in (1, 2):
        continue
    name = t["name"]
    if t["ch"] == 1:
        target = special.get(name, [name + ".l"])
        region = None
    else:
        part = name.lower().replace(" oblique", " abdominal oblique")
        target = [k for k in names
                  if (k.lower() == part + " muscle.l" or k.lower().endswith((
                      " of " + part + ".l", " of " + part + " muscle.l", " of " + part + " muscle).l")))
                  and "bursa" not in k.lower()]
        if name == "Orbicularis oris":
            target.append("Orbicularis oris muscle.r")
        region = {"Upper limb": "arm", "Lower limb": "leg"}.get(t["group"], "torso")
        if name.startswith("Pectoralis"):
            region = "torso"
        if name in ("Sternocleidomastoid", "Masseter", "Orbicularis oculi", "Orbicularis oris"):
            region = "head"
        print(name, region, target)
    assert target, name
    models[name] = [target, region]


def pack(name):
    vertices, faces = array("h"), array("H")
    for line in (folder / (name + ".obj")).read_text().splitlines():
        tag, *xyz = line.split()
        if tag == "v":
            vertices.extend(round(float(v) * 20000 - 18000 * (i == 2)) for i, v in enumerate(xyz))
        else:
            assert tag == "f" and len(xyz) == 3
            faces.extend(int(v) - 1 for v in xyz)
    assert max(faces) < len(vertices) // 3
    if sys.byteorder == "big":
        vertices.byteswap()
        faces.byteswap()
    return [len(vertices), b64encode(vertices.tobytes() + faces.tobytes()).decode()]


parts = set().union(*context.values(), *(m[0] for m in models.values()))
data = {"models": models, "context": context, "parts": {k: pack(k) for k in sorted(parts)}}
Path(__file__).with_name("models.js").write_text(
    "// Z-Anatomy and BodyParts3D meshes. Attribution and license in media/MODELS.txt\n"
    + "window.anatomy3D = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
)
