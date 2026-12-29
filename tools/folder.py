"""Assemble an offline, lower-memory zip without copying PDFs or unrelated files."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import argparse
root=Path(__file__).resolve().parents[1]
src=root/'prototype'
parser=argparse.ArgumentParser()
parser.add_argument('output',type=Path)
parser.add_argument('--college',type=Path)
args=parser.parse_args()
if args.college and args.output.resolve().is_relative_to(root):
    parser.error('Write the personal edition outside the public repository')
with ZipFile(args.output,'w',ZIP_DEFLATED) as out:
    for path in [src/'index.html',*src.glob('*.js'),*src.glob('*.css'),*(src/'refs').iterdir(),*(src/'media').rglob('*')]:
        if not path.is_file() or path.name in ('preview.js','config.js') or path.suffix=='.jpeg':continue
        out.write(path,'Anatomy/'+str(path.relative_to(src)))
    out.writestr('Anatomy/config.js','window.hasCollege='+('true' if args.college else 'false')+';')
    if args.college:
        for i,n in enumerate([47,20,20,20,20,20,20,9,20,20,11]):
            for j in range(1,n+1):
                name=f'{i}-{j}.jpg'
                out.write(args.college/name,'Anatomy/college/'+name)
        for i in range(32):
            out.write(args.college/f's{i}.jpg',f'Anatomy/college/s{i}.jpg')
print(args.output)
