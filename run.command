#!/bin/bash
cd "$(dirname "$0")"
if [ ! -d node_modules ]; then
  echo "Installing packages (first time only)..."
  npm install
fi
(sleep 4 && open http://localhost:3000) &
echo "Starting Placement Tracker... Browser will open http://localhost:3000"
echo "Press Ctrl+C to stop."
npm run dev
