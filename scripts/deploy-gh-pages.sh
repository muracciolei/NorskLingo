#!/usr/bin/env bash
# Publica el build de NorskLingo en la rama gh-pages usando la llave SSH.
# Uso: npm run deploy
set -euo pipefail

cd "$(dirname "$0")/.."

remote="$(git remote get-url origin)"
tmp="$(mktemp -d /tmp/norsklingo-deploy.XXXXXX)"
trap 'rm -rf "$tmp"' EXIT

echo "Compilando…"
npm run build

echo "Preparando la rama gh-pages…"
cp -R dist/. "$tmp/"
touch "$tmp/.nojekyll"

cd "$tmp"
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.name="muracciolei" \
    -c user.email="muracciolei@users.noreply.github.com" \
    commit -qm "Deploy NorskLingo $(date '+%Y-%m-%d %H:%M')"

echo "Publicando en gh-pages…"
git push -f "$remote" gh-pages

echo "Listo: https://muracciolei.github.io/NorskLingo/"
