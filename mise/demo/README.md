# Démo mise : « la boutique »

Un petit monorepo pour montrer mise en vrai, et avoir de quoi répondre aux questions :

- `apps/api` : une API Node 24 (un serveur HTTP, des tests `node --test`, une dépendance npm) ;
- `apps/worker` : un script Python 3.13, avec son venv créé tout seul ;
- à la racine : la config partagée (tools, env, tasks), des tasks dans `mise-tasks/`, la CI GitHub et GitLab.

Rien de tout ça ne demande de Makefile, de `.envrc`, de `nvm use` ou de `source .venv/bin/activate`.

Testé avec mise 2026.12.6 (décembre 2026). `[deps]` et `[daemons]` sont expérimentaux : `experimental = true` est déjà dans `mise.toml`.

## Préparer

```sh
./prepare.sh              # copie la démo dans /tmp/mise-demo, un repo git neuf
cd /tmp/mise-demo
```

Pourquoi une copie : mise lit aussi les `mise.toml` des dossiers parents (ceux du repo des talks), et `--affected` a besoin d'un historique git propre.

Il faut mise ≥ 2026.12.0 (`min_version` le vérifie), git, et du réseau pour télécharger Node, Python et les paquets npm la première fois. Pour la partie daemons, pitchfork ≥ 2.25 : mise l'installe tout seul s'il manque.

## Le scénario (~10 min)

### 1. Premier contact : la variable obligatoire

```sh
mise install                      # refusé : API_TOKEN manque, avec le message d'aide
cp mise.local.toml.example mise.local.toml
mise install                      # Node 24, Python 3.13, prettier (backend npm)
```

À dire : l'erreur arrive avant tout le reste, avec le mode d'emploi. `mise.local.toml` est dans `.gitignore`.

### 2. Les tools et l'env

```sh
mise ls --current                 # qui vient de quel fichier
node --version                    # v24, dans le shell activé
cd apps/worker && python --version && cd -   # Python 3.13 seulement ici
mise x node@22 -- node --version  # une version ponctuelle, sans rien installer à la main
mise env | grep -E 'APP_NAME|LOG_LEVEL|CATALOGUE'
mise -E staging env | grep -E 'LOG_LEVEL|API_PORT'   # profil staging : debug, port 3100
```

À dire : chaque dossier a ses versions, et elles sont dans git. `CATALOGUE` est calculé avec `{{config_root}}`.

### 3. Les tasks

```sh
mise tasks --all                  # toutes les tasks, de tous les projets
mise run //apps/api:build         # construit dist/
mise run //apps/api:build         # « sources up-to-date, skipping »
mise run deploy --help            # l'aide générée depuis la spec usage
mise run deploy dev               # refusé : dev n'est pas dans les choix
mise run deploy staging --dry-run # demande confirmation, après le build
mise run rapport                  # une task Node dans un fichier, qui dépend d'une task Bash
mise run db:seed --vide           # un flag défini dans un commentaire #USAGE
mise run //apps/api:legacy-test   # la même suite, sur Node 22, avec LOG_LEVEL=debug
mise run check                    # lint + tests des deux projets, en parallèle
```

### 4. Le monorepo et `--affected`

```sh
git switch -c v2
sed -i.bak 's|/health"|/health" /* v2 */|' apps/api/src/server.js && rm apps/api/src/server.js.bak
git commit -qam "v2 de l'API"
mise run --affected --affected-base main --affected-explain --dry-run test   # seulement l'API
mise run --affected --affected-base main test

git switch main && git switch -c stock
sed -i.bak 's/"stock": 0/"stock": 7/' data/produits.json && rm data/produits.json.bak
git commit -qam "réassort"
mise run --affected --affected-base main --affected-explain --dry-run test   # les deux projets
git switch main
```

À dire : `data/` n'appartient à aucun projet, donc il les touche tous. Les projets sont déclarés dans `[monorepo.projects]` : avec un workspace npm, uv ou Cargo, mise les trouverait tout seul.

### 5. Les dépendances

```sh
rm -rf apps/api/node_modules
mise run //apps/api:test          # npm install relancé tout seul avant la task
(cd apps/api && mise deps npm --explain)   # pourquoi c'est à jour
```

### 6. Les daemons

```sh
cd apps/api                       # le daemon est déclaré dans apps/api/mise.toml
mise daemons start api            # attend que /health réponde
curl -s localhost:3000/produits
mise daemons                      # l'état
mise daemons logs api
mise daemons stop api
cd -
```

À dire : le daemon tourne avec les tools et l'env du projet (Node 24, `APP_NAME`, `CATALOGUE`), sans rien exporter à la main. Si pitchfork n'est pas installé, mise l'installe au premier `start`.

### 7. Le bootstrap et le lockfile

```sh
mise generate install-script --write bin/mise   # une fois, par la personne qui maintient le repo
./bin/mise --version                             # ce que lancent les nouveaux, sans mise installé
mise lock                                        # versions, URLs et checksums dans mise.lock
git add bin/mise mise.lock && git commit -qm "bootstrap"
```

### 8. La CI

Montrer `.github/workflows/ci.yml` et `.gitlab-ci.yml` : trois lignes utiles, les mêmes commandes qu'en local. `API_TOKEN` vient des secrets de la CI.

## Questions probables, et la commande pour répondre

| Question | Réponse en direct |
|---|---|
| « Et sans `mise activate` ? » | `mise x -- node --version`, ou `mise run …` : les tasks ont toujours leurs tools et leur env. |
| « On peut avoir deux versions de Node dans le même repo ? » | `mise run //apps/api:legacy-test` : la task a `tools = { node = "22" }`. |
| « Le venv Python, il faut l'activer ? » | `mise run //apps/worker:run` affiche le venv utilisé, créé par `_.python.venv`. |
| « Ça installe quoi, et d'où ? » | `mise ls --current`, puis `mise lock` et `cat mise.lock` : URL et checksum par plateforme. |
| « Et si une variable manque en CI ? » | Supprimer `mise.local.toml` et relancer n'importe quelle commande : l'erreur arrive avant, avec l'aide. |
| « Comment je sais ce que fait une task ? » | `mise tasks --all`, `mise run deploy --help`, `mise tasks info //apps/api:build`. |
| « Ça remplace mon Makefile tout de suite ? » | Non : un Makefile peut appeler `mise run …`, et une task mise peut appeler `make`. On migre task par task. |

## Différences avec le talk

- Pas de PostgreSQL ni de Redis : les presets de daemons téléchargent de vrais serveurs. Le daemon de la démo est l'API elle-même.
- Pas de `mise bootstrap` (le poste de travail) : il modifierait la machine de la personne qui présente.
