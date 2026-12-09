#!/usr/bin/env bash
# Compila NorskLingo, actualiza los archivos publicados en la raíz de main
# y también refresca la rama gh-pages. Usa la llave SSH del repo.
# Uso: npm run deploy
set -euo pipefail

cd "$(dirname "$0")/.."

remote="$(git remote get-url origin)"
stamp="$(date '+%Y-%m-%d %H:%M')"

echo "Compilando…"
npm run build

echo "Actualizando la raíz publicable…"
rm -rf assets
cp -R dist/assets assets
for file in index.html sw.js manifest.webmanifest favicon.svg icon-192.png icon-512.png apple-touch-icon.png; do
  cp -f "dist/$file" .
done
touch .nojekyll

git add index.html assets sw.js manifest.webmanifest favicon.svg icon-192.png icon-512.png apple-touch-icon.png .nojekyll
if ! git diff --cached --quiet; then
  git -c user.name="muracciolei" \
      -c user.email="muracciolei@users.noreply.github.com" \
      commit -qm "Deploy NorskLingo $stamp"
fi

echo "Publicando main…"
git push origin main

echo "Actualizando gh-pages…"
tmp="$(mktemp -d /tmp/norsklingo-deploy.XXXXXX)"
trap 'rm -rf "$tmp"' EXIT
cp -R dist/. "$tmp/"
touch "$tmp/.nojekyll"
cd "$tmp"
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.name="muracciolei" \
    -c user.email="muracciolei@users.noreply.github.com" \
    commit -qm "Deploy NorskLingo $stamp"
git push -f "$remote" gh-pages

echo "Listo: https://muracciolei.github.io/NorskLingo/"
