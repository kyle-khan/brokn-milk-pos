#!/bin/sh
# Cloudflare Pages build: publish only the app files, not NOTES.md or handoffs/.
set -e
rm -rf dist && mkdir dist
cp index.html sw.js manifest.webmanifest icon.svg _headers dist/
