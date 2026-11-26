#!/bin/sh
# Render source/page.html to entry.png (1024 x 1024) with headless Chrome.
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1024,1024 --screenshot=../entry.png "file://$PWD/page.html"
