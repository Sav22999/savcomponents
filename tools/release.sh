#!/bin/sh
# SavComponents — freezes the current library (dist/sav.css, dist/sav.js) as a version that never changes: v/<version>/
# (the two files, their minified copies sav.min.css and sav.min.js, and integrity.json with the hashes of all four)
#   sh tools/release.sh            uses the version written in dist/sav.js (Sav.version)
# Sites link to https://savcomponents.com/v/<version>/sav.js: a new release never breaks them.
# It also refreshes the copy of sav.css that the accounts API (saveriomorelli.com) uses to build theme CSS.
set -e
cd "$(dirname "$0")/.."
VERSION=$(sed -n "s/.*version: '\([0-9][0-9.]*\)'.*/\1/p" dist/sav.js | head -1)
[ -n "$VERSION" ] || { echo "version not found in dist/sav.js"; exit 1; }
DEST="v/$VERSION"
# the minified copies are made with esbuild (MIT), run through npx: node is needed before anything is written
ESBUILD_VERSION="${ESBUILD_VERSION:-0.28.2}"
command -v npx >/dev/null 2>&1 || { echo "npx (node) not found: it makes sav.min.js and sav.min.css with esbuild"; exit 1; }
if [ -d "$DEST" ] && [ "$1" != "--force" ]; then
  echo "$DEST already exists: a published version must not change. Bump Sav.version (or pass --force before publishing)."
  exit 1
fi
rm -rf "$DEST"
mkdir -p "$DEST"
cp dist/sav.css dist/sav.js "$DEST/"
# the same code, smaller: comments and spaces out, local names shortened (the /*! header with the version and licence stays)
npx --yes "esbuild@$ESBUILD_VERSION" "$DEST/sav.js" --minify --log-level=warning --outfile="$DEST/sav.min.js"
npx --yes "esbuild@$ESBUILD_VERSION" "$DEST/sav.css" --minify --log-level=warning --outfile="$DEST/sav.min.css"
# Subresource Integrity: hashes of the frozen files, so a site that embeds this release can pin the exact bytes
#   <script src=".../sav.js" integrity="sha384-…" crossorigin="anonymous">
sri() { echo "sha384-$(openssl dgst -sha384 -binary "$DEST/$1" | openssl base64 -A)"; }
printf '{\n  "sav.js": "%s",\n  "sav.css": "%s",\n  "sav.min.js": "%s",\n  "sav.min.css": "%s"\n}\n' \
  "$(sri sav.js)" "$(sri sav.css)" "$(sri sav.min.js)" "$(sri sav.min.css)" > "$DEST/integrity.json"
echo "released $DEST"
# the version menu of the site lists every release (window.SAVC_RELEASES in index.html, newest first)
if ! grep -q "SAVC_RELEASES = \[.*'$VERSION'" index.html; then
  sed "s/SAVC_RELEASES = \[/SAVC_RELEASES = ['$VERSION', /" index.html > index.html.tmp && mv index.html.tmp index.html
  echo "added $VERSION to the version menu (index.html)"
fi
# icons are not copied: every version uses the shared set icons/<Sav.iconsVersion>/ (see tools/release-icons.sh)
ICONS=$(sed -n "s/.*Sav.iconsVersion = '\([0-9][0-9.]*\)'.*/\1/p" dist/sav.js | head -1)
[ -d "icons/$ICONS" ] || echo "warning: icons/$ICONS does not exist (Sav.iconsVersion in dist/sav.js)"
for KIND in flags maps; do
  V=$(sed -n "s/.*Sav.${KIND}Version = '\([0-9][0-9.]*\)'.*/\1/p" dist/sav.js | head -1)
  [ -d "$KIND/$V" ] || echo "warning: $KIND/$V does not exist (Sav.${KIND}Version in dist/sav.js)"
done


API_DIR="${SAVCOMPONENTS_API_DIR:-$HOME/Documents/Projects/SaverioMorelli/projects/savcomponents}"
if [ -d "$API_DIR/lib" ]; then
  cp dist/sav.css "$API_DIR/lib/sav.css"
  echo "updated $API_DIR/lib/sav.css (upload it with the API)"
else
  echo "API folder not found ($API_DIR): copy dist/sav.css to projects/savcomponents/lib/sav.css on saveriomorelli.com"
fi

# what search engines and language models read (llms.txt, llms-full.txt, sitemap.xml, the structured data of index.html)
if command -v node >/dev/null 2>&1; then node tools/seo.mjs; else echo "node not found: run node tools/seo.mjs before uploading"; fi
