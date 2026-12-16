#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
node_modules/.bin/esbuild main.js --bundle --minify --outfile=b.js
python3 - <<'PY'
import base64
enc=lambda s:base64.b64encode(open(s,'rb').read()).decode()
open('built.html','w').write(open('template').read().replace('FONT',enc('node_modules/@fontsource/fredoka/files/fredoka-latin-600-normal.woff2')).replace('CONTROLS',open('controls').read().replace('TRACK',enc('song.mp3'))).replace('BUNDLE',open('b.js').read()))
PY
(echo '<!--'; cat node_modules/three/LICENSE node_modules/@fontsource/fredoka/LICENSE; echo '-->') >> built.html
mv built.html ../index.html
