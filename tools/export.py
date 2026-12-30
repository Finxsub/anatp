"""Build the full atlas as one HTML file with embedded images and fonts."""

import base64
import re

from pack import SITE as src, inputs

output, files = inputs(__doc__, html=True)


def encoded(p):
    return base64.b64encode(p.read_bytes()).decode()


def style(m):
    css = (src / m[1].partition("?")[0]).read_text()
    for name, mime in [
        ("inter.woff2", "font/woff2"),
        ("manrope.woff2", "font/woff2"),
        ("scope.png", "image/png"),
    ]:
        css = css.replace(
            "media/" + name, "data:" + mime + ";base64," + encoded(src / "media" / name)
        )
    return "<style>" + css + "</style>"


def script(m):
    text = (src / m[1].partition("?")[0]).read_text()
    return "<script>" + text + "</script>"


html = (src / "index.html").read_text()
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', style, html)
html = re.sub(r'<script src="([^"]+)"></script>', script, html)
for path in (src / "refs").glob("*.webp"):
    files["refs/" + path.name] = path

loader = """<script>
const embedded = new Map();
window.getMedia=path=>{
 if(!embedded.has(path)){
   const node=document.getElementById('file:'+path);
   if(!node)return path;
   const bytes=Uint8Array.fromBase64
     ? Uint8Array.fromBase64(node.textContent)
     : Uint8Array.from(atob(node.textContent),c=>c.charCodeAt(0));
   const type={webp:'image/webp',jpg:'image/jpeg',pdf:'application/pdf',csv:'text/csv'}[path.split('.').pop()];
   const url=URL.createObjectURL(new Blob([bytes],{type}));
   embedded.set(path,url);
   node.remove();
 }
 return embedded.get(path);
}
</script>"""
if not any(name.endswith(".pdf") for name in files):
    loader = loader.replace("<script>", "<script>window.atlasCompact = true;")
credits = "\n".join(
    p.read_text()
    for p in [*sorted((src / "media").glob("*.txt")), src / "refs/CREDITS.md"]
)
a, b = html.split("<script>", 1)
with output.open("w") as out:
    out.write(a)
    for name, p in sorted(files.items()):
        out.write(
            f'<script type="application/octet-stream" id="file:{name}">{encoded(p)}</script>\n'
        )
    out.write(
        '<script type="text/plain" id="credits">Anatomy by Subash. College compilation by Amit Alok Mandal, 12th batch.\n'
        + credits
        + "</script>"
    )
    out.write(loader + "<script>" + b)
print(len(files), "embedded files,", output.stat().st_size, "bytes")
