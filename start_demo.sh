#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
printf 'EventOS demo: http://localhost:8000\n'
python3 -m http.server 8000
