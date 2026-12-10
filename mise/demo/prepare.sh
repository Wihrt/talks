#!/usr/bin/env bash
# Copie la démo dans un repo git neuf, hors du repo des talks :
# mise lit les mise.toml des dossiers parents, et --affected a besoin de git.
set -euo pipefail
cible="${1:-/tmp/mise-demo}"
src="$(cd "$(dirname "$0")" && pwd)"

rm -rf "$cible"
mkdir -p "$cible"
(cd "$src" && tar --exclude=node_modules --exclude=.venv --exclude=dist --exclude=mise.local.toml --exclude=prepare.sh -cf - .) | (cd "$cible" && tar -xf -)
cd "$cible"
git init -q -b main
git add -A
git -c user.name=demo -c user.email=demo@example.com commit -qm "La boutique, avant mise"
mise trust -q --all 2>/dev/null || mise trust --all
echo "Démo prête dans $cible"
echo "  cd $cible"
