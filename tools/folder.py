"""Make a lower-memory offline ZIP. Extract before opening Anatomy/index.html."""

from zipfile import ZipFile, ZIP_DEFLATED

from pack import SITE, inputs

output, files = inputs(__doc__)
for pattern in ("index.html", "*.css", "*.js", "refs/*", "media/*"):
    for path in SITE.glob(pattern):
        if path.is_file():
            files[path.relative_to(SITE).as_posix()] = path

with ZipFile(output, "w", ZIP_DEFLATED) as archive:
    for name, path in sorted(files.items()):
        archive.write(path, "Anatomy/" + name)
print(output)
