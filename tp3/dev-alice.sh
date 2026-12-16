#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
VITE_API_URL=http://localhost:3001
VITE_DEV_TOKEN=$(curl -fsS -H 'Content-Type: application/json' \
  -d '{"username":"alice","password":"alice123"}' "$VITE_API_URL/auth/login" |
  python3 -c 'import json,sys; print(json.load(sys.stdin)["token"])')
test -n "$VITE_DEV_TOKEN"
export VITE_API_URL VITE_DEV_TOKEN
exec npm run dev -- --port 5173 --strictPort
