#!/usr/bin/env bash
cd "$(dirname "$0")"
printf 'Opening EventOS demo at http://localhost:8000\n'
(open 'http://localhost:8000' >/dev/null 2>&1 || true) &
python3 -m http.server 8000
