"""Create a self-contained static preview. Private mode embeds the local college pack."""
from pathlib import Path
import argparse, base64, json, re
root=Path(__file__).resolve().parents[1]
src=root/'prototype'
parser=argparse.ArgumentParser()
parser.add_argument('output',type=Path)
parser.add_argument('--college',type=Path,help='Private directory from college.py')
args=parser.parse_args()
if args.college and args.output.resolve().is_relative_to(root):
    parser.error('Write the personal edition outside the public repository')
def encoded(p):
    return base64.b64encode(p.read_bytes()).decode()
def style(m):
    css=(src/m[1]).read_text()
    for name,mime in [('inter.woff2','font/woff2'),('manrope.woff2','font/woff2'),('scope.png','image/png')]:
        css=css.replace('media/'+name,'data:'+mime+';base64,'+encoded(src/'media'/name))
    return '<style>'+css+'</style>'
def script(m):
    text=(src/m[1]).read_text()
    if m[1]=='config.js' and args.college:
        text='window.hasCollege=true;'
    return '<script>'+text+'</script>'
html=(src/'index.html').read_text()
html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',style,html)
html=re.sub(r'<script src="([^"]+)"></script>',script,html)
files={str(p.relative_to(src)):p for p in (src/'refs').glob('*.webp')}
if args.college:
    for i,n in enumerate([47,20,20,20,20,20,20,9,20,20,11]):
        for j in range(1,n+1):
            name=f'{i}-{j}.jpg'
            files['college/'+name]=args.college/name
    for i in range(32):
        files[f'college/s{i}.jpg']=args.college/f's{i}.jpg'
else:
    for p in (src/'media/fields').glob('*.jpg'):
        files['media/fields/'+p.name]=p
script="""<script>
const embedded = new Map();
window.getMedia=path=>{
 if(!embedded.has(path)){
   const node=document.getElementById('file:'+path);
   if(!node)return path;
   const bytes=Uint8Array.from(atob(node.textContent),c=>c.charCodeAt(0));
   const url=URL.createObjectURL(new Blob([bytes],{type:path.endsWith('.webp')?'image/webp':'image/jpeg'}));
   embedded.set(path,url);
   node.remove();
 }
 return embedded.get(path);
}
</script>"""
credits='\n'.join(p.read_text() for p in [*sorted((src/'media').glob('*.txt')),src/'refs/CREDITS.md'])
a,b=html.split('<script>',1)
with args.output.open('w') as out:
    out.write(a)
    for name,p in sorted(files.items()):
        out.write(f'<script type="application/octet-stream" id="file:{name}">{encoded(p)}</script>\n')
    out.write('<script type="text/plain" id="credits">Anatomy by Subash. College compilation by Amit Alok Mandal, 12th batch.\n'+credits+'</script>')
    out.write(script+'<script>'+b)
print(len(files),'embedded files,',args.output.stat().st_size,'bytes')
