#!/bin/bash
# ============================================================
#  Valura Asset Pages — double-click launcher (macOS)
#  Double-click this file in Finder. It starts a tiny local
#  web server and opens the pages in your default browser.
#  Keep the Terminal window open while viewing; close it to stop.
# ============================================================
cd "$(dirname "$0")" || exit 1
PORT=8756

# If something is already serving this port, just open it.
if curl -s "http://localhost:$PORT" >/dev/null 2>&1; then
  open "http://localhost:$PORT/index.html"
  echo "Already running → http://localhost:$PORT/index.html"
  exit 0
fi

echo ""
echo "  Valura Asset Pages"
echo "  ------------------"
echo "  Opening → http://localhost:$PORT/index.html"
echo "  Keep this window open while you browse."
echo "  Press  Ctrl + C  (or just close this window) to stop."
echo ""

# open the browser a moment after the server boots
( sleep 1; open "http://localhost:$PORT/index.html" ) &

# run the server in the foreground (Python 3 ships with macOS)
python3 -m http.server "$PORT"
