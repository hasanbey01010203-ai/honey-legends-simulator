#!/bin/sh
# Honey Legends Simulator: macOS ve Linux. Kurulum gerektirmez.
f="$(cd "$(dirname "$0")" && pwd)/release/oyna.html"
[ -f "$f" ] || { echo "release/oyna.html yok. Once: npm install && npm run build && npm run pack"; exit 1; }
if command -v open >/dev/null 2>&1; then open "$f"; elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$f"; else echo "Tarayicida ac: $f"; fi
