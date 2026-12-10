---
theme: default
routerMode: hash
title: "mise : est-ce que ça peut le faire ? OUI."
info: |
  mise, un seul outil pour les tools, les variables d'environnement, les tasks, les daemons,
  le bootstrap d'un projet ou d'une machine, et la CI. Et à chaque fois : ce qu'il remplace.
author: Arnaud Hatzenbuhler
colorSchema: auto
transition: fade
mdc: true
fonts:
  sans: Archivo
  serif: Literata
  mono: JetBrains Mono
layout: cover
---

<p class="eyebrow">Talk · outillage</p>
<h1 style="font-size:4.2rem;line-height:1">mise</h1>
<h2 style="margin-top:.4rem">Est-ce que ça peut le faire ? <span style="color:var(--oui)">OUI.</span></h2>
<p class="muted" style="margin-top:2rem">Arnaud Hatzenbuhler</p>

<!--
**⏱ Ouverture : ~4 min (slides 1 à 5)**

Repères : titre · « mise », prononcé « mise » comme dans « mise en place » · un outil, beaucoup de casquettes
-->

---

<div class="grid grid-cols-2 gap-12" style="height:100%;align-items:center">
<div style="display:grid;justify-items:center;gap:1rem">
<img src="./arnaud.jpg" alt="Arnaud Hatzenbuhler" style="width:15rem;height:15rem;object-fit:cover;border-radius:50%;border:5px solid var(--accent)">
<h1 style="margin:0;font-size:2.4rem">Arnaud Hatzenbuhler</h1>
<p style="margin:0;color:var(--accent);font-family:Archivo,sans-serif;font-weight:600;font-size:1.2rem">Platform Engineer / Expert DevOps</p>
<p class="eyebrow" style="margin:0">OBS</p>
</div>
<div style="display:grid;justify-items:center;gap:1rem">
<div style="background:#fff;color:#1d1a16;border:1px solid var(--line);border-radius:12px;padding:1.2rem"><svg viewBox="0 0 33 33" role="img" aria-label="QR code LinkedIn" style="width:14rem;height:14rem;display:block"><path stroke="currentColor" d="M0 0.5h7m2 0h1m3 0h2m1 0h1m1 0h3m2 0h1m2 0h7m-33 1h1m5 0h1m3 0h9m2 0h2m1 0h1m1 0h1m5 0h1m-33 1h1m1 0h3m1 0h1m1 0h4m1 0h1m1 0h1m2 0h4m4 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h3m1 0h4m1 0h1m2 0h3m1 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m1 0h1m2 0h1m3 0h1m2 0h3m2 0h1m2 0h1m1 0h3m1 0h1m-33 1h1m5 0h1m1 0h1m3 0h2m1 0h4m2 0h1m2 0h1m1 0h1m5 0h1m-33 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-25 1h1m1 0h3m2 0h1m3 0h1m1 0h2m1 0h1m-25 1h1m1 0h5m3 0h1m1 0h4m1 0h1m4 0h3m1 0h5m-27 1h2m1 0h1m3 0h1m4 0h1m1 0h2m1 0h1m1 0h1m2 0h2m1 0h2m1 0h1m-29 1h4m2 0h2m3 0h4m2 0h2m1 0h1m1 0h1m1 0h1m1 0h2m-31 1h5m1 0h2m1 0h2m2 0h1m1 0h1m1 0h6m2 0h1m1 0h4m-31 1h1m4 0h2m1 0h1m7 0h4m1 0h4m2 0h2m1 0h1m-32 1h5m2 0h2m1 0h2m2 0h4m1 0h1m2 0h2m2 0h1m2 0h4m-33 1h1m1 0h1m3 0h2m2 0h1m2 0h1m3 0h1m4 0h1m2 0h3m2 0h2m-32 1h3m1 0h1m4 0h3m1 0h2m1 0h1m2 0h3m3 0h2m3 0h1m-29 1h2m1 0h4m3 0h1m1 0h1m2 0h1m4 0h1m1 0h2m1 0h2m3 0h1m-32 1h1m3 0h1m1 0h1m2 0h1m2 0h2m3 0h4m1 0h5m1 0h4m-32 1h2m2 0h2m3 0h1m1 0h1m1 0h2m2 0h1m1 0h1m4 0h1m1 0h2m1 0h2m-32 1h2m1 0h2m3 0h1m2 0h2m3 0h1m4 0h1m1 0h1m1 0h1m1 0h5m-32 1h1m4 0h2m2 0h2m1 0h1m4 0h4m4 0h1m2 0h2m-30 1h1m1 0h2m6 0h4m1 0h1m1 0h1m1 0h1m3 0h1m2 0h1m2 0h1m2 0h1m-33 1h1m1 0h1m3 0h1m2 0h2m4 0h1m4 0h1m3 0h2m3 0h3m-32 1h1m4 0h1m1 0h4m2 0h1m1 0h1m4 0h8m1 0h3m-32 1h1m1 0h2m2 0h2m6 0h2m1 0h2m3 0h1m1 0h5m3 0h1m-25 1h2m1 0h1m4 0h1m1 0h3m2 0h2m3 0h1m1 0h1m1 0h1m-33 1h7m4 0h2m1 0h5m2 0h4m1 0h1m1 0h1m1 0h2m-32 1h1m5 0h1m1 0h5m2 0h1m4 0h5m3 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m1 0h2m1 0h2m4 0h2m1 0h1m3 0h6m1 0h2m-33 1h1m1 0h3m1 0h1m1 0h3m1 0h4m1 0h1m1 0h1m1 0h3m1 0h1m2 0h1m2 0h2m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h2m1 0h1m3 0h7m2 0h1m-31 1h1m5 0h1m2 0h3m1 0h1m5 0h4m2 0h2m1 0h3m-31 1h7m1 0h1m1 0h1m2 0h3m1 0h1m4 0h3m1 0h2m3 0h1"/></svg>
</div>
<p class="eyebrow" style="margin:0">LinkedIn</p>
</div>
</div>

<!--
**⏱ ~30 s**
-->

---
layout: center
class: text-center
---

<p class="eyebrow">Le README d'onboarding, version 2024</p>
<h1>Pour travailler sur ce projet, installez…</h1>

<div class="pile">
<span>Homebrew</span><span>asdf</span><span>nvm</span><span>pyenv</span><span>tfenv</span><span>direnv</span><span>.env</span><span>Makefile</span><span>Taskfile</span><span>justfile</span><span>npm scripts</span><span>process-compose</span><span>docker compose</span><span>chezmoi</span><span>Ansible</span><span>scripts/setup.sh</span><span>husky</span>
</div>

<p class="fixline" style="margin-top:1.6rem">Dix-sept outils, dix-sept syntaxes, et un « chez moi ça marche » garanti.</p>

<!--
Repères : qui a déjà eu ce README ? · chaque outil a sa config, sa version, son install · l'onboarding prend une journée

- Faire lever les mains : « qui a au moins 5 de ces outils sur son poste ? »
- Le problème n'est pas chaque outil : ils sont tous bons. C'est la pile.
-->

---

<p class="eyebrow">mise, en une phrase</p>
<h1>Les outils, l'environnement, les tâches</h1>

<p class="lead" style="margin-top:1rem">« mise installs the development tools your projects need, sets their environment variables, and runs their tasks. »</p>
<p class="muted small" style="margin-top:-.4rem">— <code>mise --help</code>, première ligne</p>

<div class="three">
<div><b>Tools</b><code>[tools]</code><p>Node, Python, Terraform, kubectl… à la bonne version, par projet.</p></div>
<div><b>Env</b><code>[env]</code><p>Les variables du projet, chargées en entrant dans le dossier.</p></div>
<div><b>Tasks</b><code>[tasks]</code><p>Les commandes du projet, avec leurs dépendances.</p></div>
</div>

<p class="fixline">Un binaire Rust, un fichier <code>mise.toml</code>. Par Jeff Dickey (jdx), anciennement « rtx ».</p>

<!--
Repères : la définition officielle · trois piliers historiques · un seul fichier versionné

- Open source, MIT, écrit en Rust, très rapide (pas de shim lent à la asdf).
- Sorties très fréquentes, versionnage calendaire (2026.12.x).
- Ces trois piliers, c'était le mise de 2024. Ce soir on va voir qu'il fait beaucoup plus.
-->

---
layout: center
class: text-center
---

<p class="eyebrow">La règle du jeu</p>
<div class="statement">« Est-ce que mise peut faire <em>X</em> ? »</div>
<p class="lead muted" style="margin-top:1.4rem">À chaque fois : comment, et ce que ça remplace.</p>

<!--
Repères : fil rouge du talk · une question, une réponse · regardez la taille de la réponse

- Annoncer le jeu : la réponse va être la même à chaque fois. Mais elle va grossir.
-->

---
layout: section
---

<p class="eyebrow">Partie 1</p>
<h1>Les tools</h1>

<!--
**⏱ Partie 1 : ~6 min**
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…installer Node 24 pour ce projet, et seulement celui-là ?</p>
<div v-click class="oui s1">OUI</div>

---

<p class="eyebrow">Tools</p>
<h1>Une commande, un fichier versionné</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```bash
mise use node@24 python@3.14 terraform@1.14
```

```toml
# mise.toml (écrit par mise use)
[tools]
node = "24"
python = "3.14"
terraform = "1.14"
```

</div>
<div>

```bash
cd mon-projet     # node 24
cd ../legacy      # node 18, tout seul
mise x node@22 -- node --version   # ponctuel
mise use -g node@24                # défaut global
mise outdated && mise upgrade
```

</div>
</div>

<p class="fixline">Avec <code>mise activate</code>, la bonne version est sur le <code>PATH</code> dès que vous entrez dans le dossier.</p>

<!--
Repères : mise use = install + écriture du mise.toml · on change de dossier, on change de version · mise x pour du ponctuel

- `mise activate zsh` dans le .zshrc pour le shell interactif ; `--shims` pour les IDE et les scripts.
- Lit aussi `.tool-versions` (asdf), `.nvmrc`, `.python-version` : migration en douceur.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…installer aussi kubectl, jq, un binaire GitHub, un CLI npm, un outil Python ?</p>
<div v-click class="oui s2">OUI</div>

---

<p class="eyebrow">Tools</p>
<h1>Un registre, plein de backends</h1>

```toml
[tools]
kubectl = "1.34"                       # registre mise (aqua derrière)
jq = "latest"
"github:cli/cli" = "2"                 # n'importe quelle release GitHub
"npm:prettier" = "3"                   # paquet npm, isolé
"pipx:ansible-core" = "2.20"           # outil Python, via uv
"cargo:cargo-nextest" = "latest"       # crate Rust
"go:golang.org/x/tools/cmd/goimports" = "latest"
ripgrep = { version = "15", os = ["linux", "macos"] }
node = { version = "24", postinstall = "corepack enable" }
```

<div class="cards four small" style="margin-top:.6rem">
<div><b><code>aqua:</code></b><p>Le registre aqua : checksums, signatures.</p></div>
<div><b><code>github:</code></b><p>Releases GitHub, GitLab, Forgejo.</p></div>
<div><b><code>npm:</code> <code>pipx:</code></b><p>Écosystèmes de langages.</p></div>
<div><b><code>cargo:</code> <code>go:</code></b><p>Compilés depuis les sources.</p></div>
</div>

<!--
Repères : `mise search jq` pour trouver · un backend = une source · options par tool (os, postinstall)

- `mise registry` liste les noms courts et leur backend.
- Plus besoin d'un `npm install -g` qui pollue la machine : chaque projet a ses CLIs.
- asdf existe encore comme backend, mais marqué legacy.
-->

---

<p class="eyebrow">Tools · bonus</p>
<h1>Même les scripts ont leurs versions</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```js
#!/usr/bin/env -S mise x node@24 -- node
// scripts/migrate.js : tourne avec Node 24,
// même si la machine n'a pas Node
console.log(process.version)
```

</div>
<div>

```bash
# Le tool a une faille connue ?
mise audit
mise upgrade --vulnerable
```

</div>
</div>

<p class="fixline"><code>mise audit</code> interroge OSV.dev pour chaque version déclarée, et sort du SARIF pour GitHub.</p>

<!--
Repères : shebang mise x · un script autonome · mise audit = scan de vulnérabilités des tools

- `mise audit --format sarif` : directement exploitable dans GitHub code scanning.
-->

---

<p class="eyebrow">Tools · ce que ça remplace</p>
<h1>Un gestionnaire de versions pour tous</h1>

<div class="rip">
<span class="lbl">Remplace</span>
<s>asdf</s><s>nvm</s><s>pyenv</s><s>rbenv</s><s>tfenv</s><s>sdkman</s><s>devbox</s><s class="part">Homebrew</s><s>npm i -g</s>
<span class="to"><span class="arr">→</span><b>[tools]</b></span>
<span class="note">Homebrew en pointillés : pour les CLIs de dev, oui. Pour les applis du poste, on y revient dans le bootstrap.</span>
</div>

<!--
Repères : un outil par langage → un outil pour tous · compatible .tool-versions · Homebrew partiellement… pour l'instant

- devbox : même promesse (environnement reproductible) sans passer par Nix.
-->

---
layout: section
---

<p class="eyebrow">Partie 2</p>
<h1>L'environnement</h1>

<!--
**⏱ Partie 2 : ~5 min**
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…charger mes variables d'environnement quand j'entre dans le dossier ?</p>
<div v-click class="oui s3">OUI</div>

---

<p class="eyebrow">Env</p>
<h1>Les variables du projet, au même endroit</h1>

```toml {all|2-3|4|5|6|7|all}
[env]
NODE_ENV = "development"
PROJECT_LIB = "{{config_root}}/lib"          # templates
_.file = ".env"                              # charge un .env existant
_.path = ["./bin", "node_modules/.bin"]      # complète le PATH
_.python.venv = { path = ".venv", create = true }
_.source = "./scripts/env.sh"                # source un script shell
```

<p class="fixline">Chargées par le shell activé, par <code>mise x</code>, par chaque task. Déchargées en sortant du dossier.</p>

<!--
Repères : valeurs simples · templates · les directives `_.` · le venv Python créé et activé tout seul

- Le `.env` existant continue de marcher : migration sans rien casser.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…refuser de démarrer s'il manque une variable obligatoire ?<small>Et dire à la personne où la trouver.</small></p>
<div v-click class="oui s4">OUI</div>

---

<p class="eyebrow">Env</p>
<h1>Les variables obligatoires</h1>

```toml
[env]
API_TOKEN = { required = true }
DATABASE_URL = { required = "Demande l'URL à l'équipe, puis mets-la dans mise.local.toml" }
```

<pre class="term" style="margin-top:.8rem"><span class="p">$</span> mise run dev
<span class="err">mise ERROR</span> Required environment variable 'DATABASE_URL' is not defined. It must be set
before mise runs or in a later config file. (Required in: ~/src/shop/mise.toml)
Help: Demande l'URL à l'équipe, puis mets-la dans mise.local.toml</pre>

<p class="fixline">Plus de <code>undefined</code> au runtime : l'erreur arrive avant, avec le mode d'emploi.</p>

<!--
Repères : required = true · ou une chaîne = message d'aide · sortie réelle de mise 2026.12

- Échoue pour `mise run`, `mise x`, `mise env`. Dans un shell activé : simple avertissement, on n'est pas bloqué.
- `mise.local.toml` : surcharge personnelle, jamais commitée.
-->

---

<p class="eyebrow">Env</p>
<h1>Profils et secrets</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```bash
# mise.toml + mise.staging.toml
mise -E staging run deploy
MISE_ENV=ci mise run test
```

```toml
[env]
API_TOKEN = { value = "…", redact = true }
_.file = { path = ".env.json", redact = true } # SOPS
```

</div>
<div>

```bash
# experimental : chiffré avec age, commitable
mise set --age-encrypt --prompt DB_PASSWORD
```

```toml
[env]
DB_PASSWORD = { age = "YWdlLWVuY3J5cHRpb24…" }
```

</div>
</div>

<div class="tags" style="margin-top:.6rem"><span class="tag t-ok">SOPS : stable</span><span class="tag t-exp">age, fnox : expérimental</span></div>

<!--
Repères : profils par fichier (`mise.<env>.toml`) · `redact` masque dans les logs · SOPS déchiffré sans le CLI sops

- fnox (autre outil de jdx) : 1Password, AWS Secrets Manager… et `secrets = ["DEPLOY_KEY"]` donne un secret à une seule task.
- mise-action masque les valeurs `redact` dans les logs GitHub Actions.
-->

---

<p class="eyebrow">Env · ce que ça remplace</p>
<h1>Plus besoin d'un <code>.envrc</code></h1>

<div class="rip">
<span class="lbl">Remplace</span>
<s>direnv</s><s>dotenv</s><s>.envrc</s><s>source venv/bin/activate</s><s>export … dans le README</s>
<span class="to"><span class="arr">→</span><b>[env]</b></span>
</div>

<!--
Repères : direnv · dotenv · le venv à activer à la main · tout dans le même fichier que les tools
-->

---
layout: section
---

<p class="eyebrow">Partie 3 · le gros morceau</p>
<h1>Les tasks</h1>

<!--
**⏱ Partie 3 : ~10 min.** C'est le cœur du talk.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…lancer les commandes du projet ?</p>
<div v-click class="oui s5">OUI</div>

---

<p class="eyebrow">Tasks · les bases</p>
<h1>Un Makefile, sans les tabulations</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```toml
[tasks]
lint = "eslint ."
ci = ["mise run lint", "mise run test"]

[tasks.build]
description = "Construit l'appli"
alias = "b"
run = "vite build"

[tasks.test]
depends = ["build"]
run = "vitest run"
```

</div>
<div>

```bash
mise run build     # ou : mise r b
mise build         # raccourci
mise run           # sélecteur interactif
mise tasks         # la liste, avec descriptions
mise tasks deps    # l'arbre des dépendances
```

</div>
</div>

<p class="fixline">Le <code>run</code> s'exécute avec les tools et l'env du projet : pas de <code>npx</code>, pas de chemin absolu.</p>

<!--
Repères : une chaîne, un tableau, une table · depends · le sélecteur interactif · mise tasks pour la doc

- `mise generate task-docs --inject --output README.md` : la doc des tasks dans le README, à jour.
-->

---

<p class="eyebrow">Tasks · par task</p>
<h1>Chaque task peut avoir ses tools et son env</h1>

```toml {all|7|8|all}
[tools]
node = "24"

[env]
LOG_LEVEL = "info"

[tasks.legacy-test]
description = "Tests sur l'ancienne version de Node"
tools = { node = "22" }
env = { LOG_LEVEL = "debug", NODE_OPTIONS = "--max-old-space-size=4096" }
run = 'echo "node $(node --version) · LOG_LEVEL=$LOG_LEVEL · $NODE_OPTIONS"'
```

<pre class="term" style="margin-top:.6rem"><span class="p">$</span> mise run test
node v24.24.0 · LOG_LEVEL=info
<span class="p">$</span> mise run legacy-test
node v22.24.0 · LOG_LEVEL=debug · --max-old-space-size=4096</pre>

<p class="fixline">La task surcharge le projet, sans rien changer pour les autres. Sortie réelle.</p>

<!--
Repères : `tools` par task = une matrice de versions sans CI · `env` par task · le reste du projet n'est pas touché

- Cas d'usage : tester sur la prochaine version de Node, un outil dont seule la task release a besoin (gh, goreleaser)…
- `mise install --include-task-tools` installe aussi ces tools-là d'avance (utile en CI).
- L'`env` d'une task n'est pas transmis à ses `depends`.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…écrire mes tasks en Python, en Node, en Bash, dans des fichiers à part ?</p>
<div v-click class="oui s6">OUI</div>

---

<p class="eyebrow">Tasks · fichiers</p>
<h1>Un dossier, n'importe quel langage</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```text
mise-tasks/
├── db/
│   ├── migrate      → mise run db:migrate
│   └── seed         → mise run db:seed
└── test/
    ├── unit         → mise run test:unit
    └── e2e          → mise run test:e2e
```

```bash
mise run 'test:*'    # toutes, en parallèle
```

</div>
<div>

```python
#!/usr/bin/env python3
#MISE description="Tests e2e"
#MISE tools={python="3.14"}
#MISE depends=["build"]
#USAGE flag "--headed" help="Navigateur visible"
import os
print("headed:", os.environ.get("usage_headed"))
```

</div>
</div>

<p class="fixline">Un fichier exécutable = une task. Les sous-dossiers deviennent des espaces de noms.</p>

<!--
Repères : mise-tasks/ · le shebang choisit le langage · les commentaires #MISE pour la config · #USAGE pour les arguments

- Marche aussi avec `uv run --script` (dépendances PEP 723 dans le script), deno, bun…
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…gérer des arguments, des choix, une aide <code>--help</code> et l'autocomplétion ?</p>
<div v-click class="oui s7">OUI</div>

---

<p class="eyebrow">Tasks · arguments</p>
<h1>Une vraie CLI, gratuitement</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```toml
[tasks.deploy]
description = "Déploie"
depends = ["build"]
confirm = "Déployer en {{usage.env}} ?"
usage = '''
arg "<env>" help="Cible" {
  choices "staging" "prod"
}
flag "--dry-run" help="Ne fait rien"
'''
run = 'echo "deploy $usage_env dry=${usage_dry_run:-false}"'
```

</div>
<div>

<pre class="term"><span class="p">$</span> mise run deploy --help
Déploie

Usage: deploy [--dry-run] &lt;env&gt;

Arguments:
  &lt;env&gt;  Cible
         [possible values: staging, prod]

<span class="p">$</span> mise run deploy dev
<span class="err">mise ERROR</span> Invalid choice for arg env: dev,
expected one of staging, prod</pre>

</div>
</div>

<p class="fixline">Validation avant exécution, <code>--help</code> généré, <code>&lt;Tab&gt;</code> qui complète <code>staging</code> et <code>prod</code>.</p>

<!--
Repères : spec « usage » (KDL) · `$usage_env` dans le script · `confirm` avant les tasks sensibles · sortie réelle

- `confirm` : sauté avec `--yes` (ou `MISE_YES=1`, activé tout seul quand `CI` est défini).
- `complete "user" run="…"` : complétion dynamique depuis une commande.
- L'ancienne syntaxe Tera `{{arg(name=…)}}` est dépréciée.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…ne rien refaire quand rien n'a changé, et relancer quand je sauvegarde ?</p>
<div v-click class="oui s8">OUI</div>

---

<p class="eyebrow">Tasks · incrémental</p>
<h1>Sources, outputs, watch</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```toml
[tasks.build]
sources = ["src/**/*.ts", "package.json"]
outputs = ["dist/**"]
run = "vite build"

[tasks.check]
depends = ["lint", "test:*"]   # en parallèle
run = "echo ok"
```

</div>
<div>

<pre class="term"><span class="p">$</span> mise run build
[build] $ vite build
<span class="p">$</span> mise run build
<span class="ok">[build] sources up-to-date, skipping</span>
<span class="p">$</span> mise run -f build      <span class="dim"># force</span>
<span class="p">$</span> mise watch build       <span class="dim"># relance à chaque sauvegarde</span>
<span class="p">$</span> mise run lint ::: test <span class="dim"># deux tasks en parallèle</span></pre>

</div>
</div>

<p class="fixline">Le cœur d'un Makefile (ne refaire que ce qui a changé), avec des globs et du parallélisme par défaut.</p>

<!--
Repères : sources/outputs = cache par horodatage · `mise watch` (watchexec) · les depends tournent en parallèle

- `-j` limite le parallélisme ; `--output keep-order` ou `summary` pour la CI.
- Expérimental : un vrai cache d'artefacts, local et distant (`cache = { enabled = true }`).
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…gérer un monorepo, et ne lancer que ce qui est touché par ma PR ?</p>
<div v-click class="oui s9">OUI</div>

---

<p class="eyebrow">Tasks · monorepo</p>
<h1>Des projets, un graphe, <code>--affected</code></h1>

<div class="grid grid-cols-2 gap-6">
<div>

```toml
# mise.toml à la racine
monorepo_root = true

[monorepo]
config_roots = ["apps/*", "libs/*"]
```

```toml
# apps/api/mise.toml
[tasks.build]
depends = ["//libs/shared:build"]
run = "go build ./..."
```

</div>
<div>

```bash
mise run //apps/api:build    # un projet
mise run '//...:test'        # tous les projets
mise run --affected test     # seulement ceux
                             # touchés par git
mise run --at main test      # la version de main,
                             # dans un worktree jetable
```

</div>
</div>

<p class="fixline">Chaque projet garde ses tools et son env. mise lit aussi les workspaces Cargo, uv, Go, Gradle et Node.</p>

<!--
Repères : `//chemin:task` · `...` = tous · `--affected` = ce que Nx ou Turborepo font, en plus simple · `--at` pour comparer avec main

- `--affected-base origin/main` en CI pour comparer à la branche cible.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…partager des tasks entre repos, et empêcher une task d'aller sur Internet ?</p>
<div v-click class="oui s10">OUI</div>

---

<p class="eyebrow">Tasks · pour aller (encore) plus loin</p>
<h1>Tasks distantes, sandbox, et le reste</h1>

```toml
[tasks.release]                       # la même task release dans 40 repos
file = "git::https://github.com/acme/ci-tasks.git//release.sh?ref=v1"

[tasks.untrusted]                     # une task qui n'a pas besoin du réseau
deny_net = true
run = "./scripts/third-party.sh"
```

<div class="cards four" style="margin-top:.6rem">
<div><b><code>[task_templates]</code></b><p>Une base commune, <code>extends</code> par task.</p></div>
<div><b><code>lock</code></b><p>Un verrou entre processus (une base de test partagée).</p></div>
<div><b><code>skip_if</code></b><p>Saute la task si la commande réussit.</p></div>
<div><b><code>--report-file</code></b><p>Un rapport JSON du run, pour la CI.</p></div>
</div>

<div class="tags" style="margin-top:.6rem"><span class="tag t-ok">sandbox : stable</span><span class="tag t-exp">tasks git:: : expérimental</span></div>
<p class="fixline" style="margin-top:.3rem"><code>mise tasks validate</code> vérifie toutes les définitions : à mettre en CI.</p>

<!--
Repères : file = git:: ou https:: · `deny_net`, `deny_write`, `deny_env` : bac à sable par task · templates, verrous, rapports

- Sandbox : `mise run --deny-net …` marche aussi en ligne de commande. Testé : `curl` ne résout plus rien.
- `MISE_TASK_OUTPUT=summary` : n'affiche que les échecs (pratique pour la CI et pour les agents IA).
-->

---

<p class="eyebrow">Tasks · ce que ça remplace</p>
<h1>Un runner de tâches qui connaît ses outils</h1>

<div class="rip">
<span class="lbl">Remplace</span>
<s>Makefile</s><s>Taskfile</s><s>justfile</s><s>npm scripts</s><s>scripts/*.sh</s><s class="part">Nx / Turborepo</s>
<span class="to"><span class="arr">→</span><b>[tasks]</b></span>
<span class="note">Nx et Turborepo en pointillés : <code>--affected</code> et le graphe sont là, le cache distant est encore expérimental.</span>
</div>

<!--
Repères : ce qui fait la différence avec just/task : les tasks tournent avec les tools et l'env du projet, sans rien installer d'autre
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…faire mon <code>npm install</code> tout seul quand le lockfile change ?</p>
<div v-click class="oui s11">OUI</div>

---

<p class="eyebrow">Dépendances</p>
<h1><code>mise deps</code> : fini les « t'as fait npm install ? »</h1>
<div class="tags"><span class="tag t-exp">expérimental</span></div>

```toml
[deps.npm]
auto = true                      # avant chaque mise run et mise x

[deps.codegen]                   # un provider maison
auto = true
sources = ["schema/*.graphql"]
outputs = ["src/generated/"]
run = "npm run codegen"
```

<p class="fixline">Ne tourne que si les entrées ont changé ou si les sorties manquent. <code>mise deps npm --explain</code> dit pourquoi.</p>

<!--
Repères : providers intégrés (npm, pnpm, uv, poetry, go, bundler, composer…) · ou maison · `auto` = avant mise run et mise x

- Remplace les hooks git « post-merge: npm install » et les fichiers témoins des Makefile.
-->

---
layout: section
---

<p class="eyebrow">Partie 4</p>
<h1>Les daemons</h1>

<!--
**⏱ Partie 4 : ~4 min.** Annoncer tout de suite : c'est expérimental.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…démarrer ma base, mon cache et mon API pour développer ?</p>
<div v-click class="oui s12">OUI</div>
<div v-click class="tags" style="justify-content:center;margin-top:.8rem"><span class="tag t-exp">expérimental</span></div>

---

<p class="eyebrow">Daemons · avec pitchfork</p>
<h1>La stack locale, dans le même fichier</h1>
<div class="tags"><span class="tag t-exp">expérimental</span></div>

<div class="grid grid-cols-2 gap-6">
<div>

```toml
[settings]
experimental = true

[daemons]
postgres = "18"           # preset : installe,
redis = "8"               # démarre, exporte DATABASE_URL

[daemons.api]
run = "exec npm run dev"
depends = ["postgres", "redis"]
ready_http = "http://localhost:3000/health"
auto = ["start", "stop"]  # suit mon shell
```

</div>
<div>

```toml
[tasks.test]
daemons = ["postgres", "redis"]
run = "npm test"
```

```bash
mise daemons start   # tout, dans l'ordre
mise daemons         # état
mise daemons logs api
mise daemons tui     # tableau de bord
mise run test        # démarre ce qu'il faut
```

</div>
</div>

<!--
Repères : pitchfork = superviseur de jdx · presets postgres, redis, nats, cockroachdb, spicedb · readiness · une task déclare ses daemons

- `auto = ["start", "stop"]` : démarre en entrant dans le dossier, s'arrête quand le dernier shell part.
- Aussi : un daemon peut être une image (`image = "postgres:18"`), une task mise, ou un serveur partagé entre worktrees (une base par checkout).
- `[daemon_groups]` : des groupes (`default`, `full`…).
-->

---

<p class="eyebrow">Daemons · ce que ça remplace</p>
<h1>Plus de <code>docker compose up</code> pour développer</h1>

<div class="rip">
<span class="lbl">Remplace</span>
<s>process-compose</s><s>foreman</s><s>overmind</s><s class="part">docker compose (dev)</s><s>« lance la base avant »</s>
<span class="to"><span class="arr">→</span><b>[daemons]</b></span>
<span class="note">Expérimental : la syntaxe peut bouger d'une version à l'autre. À tester sur un projet perso d'abord.</span>
</div>

<!--
Repères : pitchfork tout seul existe aussi (pitchfork.toml) · intégré à mise, il récupère les tools et l'env du projet
-->

---
layout: section
---

<p class="eyebrow">Partie 5</p>
<h1>Le bootstrap</h1>

<!--
**⏱ Partie 5 : ~7 min.** D'abord le projet, puis la machine, puis les machines des autres.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…s'installer tout seul, pour qu'un nouveau n'ait qu'une commande à lancer ?</p>
<div v-click class="oui s13">OUI</div>

---

<p class="eyebrow">Bootstrap · le projet</p>
<h1>Cloner, lancer, c'est tout</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```bash
# Une fois, par la personne qui maintient le repo
mise generate install-script --write ./bin/mise
git add bin/mise
```

```bash
# Le premier jour, pour tous les autres
git clone git@github.com:acme/shop.git && cd shop
./bin/mise install   # télécharge la bonne version
./bin/mise run dev   # de mise, puis tout le reste
```

</div>
<div>

```toml
min_version = "2026.12.0"

[hooks]
enter = "echo 'Bienvenue : mise run pour les tasks'"
postinstall = "mise deps"
```

```bash
mise generate devcontainer --write
mise generate git-pre-commit --task lint --write
```

</div>
</div>

<p class="fixline">Le README d'onboarding tient en deux lignes.</p>

<!--
Repères : `bin/mise` commité, épingle la version de mise · hooks à l'entrée du dossier · min_version · générateurs devcontainer et pre-commit

- Anciennement `mise generate bootstrap` : renommé en `install-script` (l'alias disparaît en 2027.9).
- `--localize` : mise et ses tools dans `.mise/` du projet, rien dans le HOME.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…installer ma machine entière ? Les paquets, les repos, mon shell, mes dotfiles ?</p>
<div v-click class="oui s14">OUI</div>

---

<p class="eyebrow">Bootstrap · la machine</p>
<h1><code>mise bootstrap</code> : un poste en un fichier</h1>

<div class="grid grid-cols-2 gap-4 tight">
<div>

```toml
# ~/.config/mise/config.toml
[bootstrap.packages]
"apt:build-essential" = "latest"
"brew:jq" = "latest"
"brew-cask:ghostty" = "latest"

[bootstrap.repos]
"~/src/talks" = { url = "git@github.com:wihrt/talks.git" }

[tools]
node = "24"
gh = "latest"
```

</div>
<div>

```toml
[dotfiles]
"~/.gitconfig" = { source = "gitconfig", mode = "copy" }
"~/.config/nvim" = "nvim"          # lien symbolique

[bootstrap.mise_shell_activate]
zsh = true

[bootstrap.user]
login_shell = "zsh"

[tasks.bootstrap]          # lancée à la fin
run = "gh auth status || gh auth login"
```

</div>
</div>

<!--
Repères : paquets système (apt, brew, dnf, pacman, winget, nix, flatpak…) · repos git · dotfiles · shell · et les tools · un seul fichier

- Aussi : services utilisateur (systemd, LaunchAgent), préférences macOS, utilisateurs, fichiers système, pare-feu, clés SSH.
- Idempotent : ce qui est déjà conforme n'est pas touché.
-->

---

<p class="eyebrow">Bootstrap · la machine</p>
<h1>Une commande sur une machine neuve</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```bash
# Installer mise, puis :
mise bootstrap --adopt wihrt/mise-config

# Ensuite, au quotidien
mise bootstrap --dry-run    # ce qui changerait
mise bootstrap status
mise bootstrap --update --upgrade
```

</div>
<div>

```bash
# Les dotfiles, avec un historique
mise dot add ~/.zshrc      # géré par mise
mise dot track ~/.config/nvim
mise dot history
mise dot rollback …
mise dot sync              # entre mes machines
```

</div>
</div>

<p class="fixline"><code>--adopt</code> clone la config dans <code>~/.config/mise</code> et l'applique. Le poste est prêt.</p>

<!--
Repères : --adopt = mon repo de config devient ma config · --dry-run d'abord · dotfiles : symlink, copie, template, ou suivi en place avec historique git

- Modes de dotfiles : symlink, symlink-each, copy, template, track, absent ; édition d'une ligne ou d'un bloc dans un fichier existant.
- Variantes par OS ou par machine (`--os macos`, `--machine`).
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…installer les machines des autres ? À distance, en SSH, une flotte ?</p>
<div v-click class="oui s15">OUI</div>

---

<p class="eyebrow">Bootstrap · la flotte</p>
<h1>Un inventaire, du SSH, et du pull signé</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```toml
[bootstrap.remote.hosts.mini-1]
host = "mini-1.lan"
user = "admin"
tags = ["ci"]

[bootstrap.remote.hosts.cache]
host = "cache.example.com"
user = "ubuntu"
tags = ["cache", "production"]
```

```bash
mise bootstrap remote --tag ci --dry-run
mise bootstrap remote --all
mise bootstrap remote exec --all -- uptime
```

</div>
<div>

```bash
# Sur l'hôte : il se converge tout seul
sudo mise bootstrap pull install \
  --repo https://github.com/acme/fleet.git \
  --ref main \
  --allowed-signers ./allowed_signers \
  --interval 30m
```

<p class="small muted">Un timer systemd (ou un LaunchDaemon) récupère la branche et n'applique que les commits <b>signés</b> par les clés autorisées.</p>

</div>
</div>

<!--
Repères : remote = push en SSH, rien à installer sur la cible (POSIX + tar) · pull = GitOps pour les machines, commits signés obligatoires

- `--ask-sudo-password` : demandé une fois par machine.
- `--github-relay-*` : les cibles lisent des repos privés via les identifiants de la machine locale, sans copier de token.
- Ne pas survendre : pour 500 serveurs hétérogènes, Ansible garde ses modules et son écosystème.
-->

---

<p class="eyebrow">Bootstrap · ce que ça remplace</p>
<h1>De l'onboarding au parc de machines</h1>

<div class="rip">
<span class="lbl">Remplace</span>
<s>scripts/setup.sh</s><s>chezmoi</s><s>GNU stow</s><s>Brewfile</s><s>yadm</s><s class="part">Ansible</s><s class="part">ansible-pull</s>
<span class="to"><span class="arr">→</span><b>mise bootstrap</b></span>
<span class="note">Ansible en pointillés : pour des postes de dev et un petit parc, oui. Pour de la gestion de configuration à grande échelle, pas encore.</span>
</div>

<!--
Repères : le Homebrew du début est maintenant barré en plein (Brewfile) · chezmoi et stow pour les dotfiles · Ansible partiellement
-->

---
layout: section
---

<p class="eyebrow">Partie 6</p>
<h1>La CI</h1>

<!--
**⏱ Partie 6 : ~5 min**
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…faire tourner exactement la même chose en CI que sur mon poste ?</p>
<div v-click class="oui s16">OUI</div>

---

<p class="eyebrow">CI · ce repo, en vrai</p>
<h1>Ce talk est construit avec mise</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```toml
# mise.toml de ce repo
[tools]
node = "24"
aube = "v2.11.0"

[tasks.build-all]
description = "Construit tous les talks"
depends = ["install"]
run = "…slidev build…"
```

```bash
# Sur mon poste : la même commande
mise run build-all
```

</div>
<div>

```yaml
# GitHub Actions : .github/workflows/pages.yml
steps:
  - uses: actions/checkout@v7
  - uses: jdx/mise-action@v5
  - run: mise run build-all
```

```yaml
# GitLab CI : .gitlab-ci.yml
build:
  image: ghcr.io/jdx/mise:2026.12.6-debian
  variables:
    MISE_DATA_DIR: $CI_PROJECT_DIR/.mise
  cache:
    key: { files: [mise.toml, mise.lock] }
    paths: [.mise/installs/]
  script:
    - mise run build-all
```

</div>
</div>

<p class="fixline">Le YAML ne décrit plus <em>comment</em> construire : il dit juste « lance la task ».</p>

<!--
Repères : le repo de ces slides · mise-action installe mise, les tools, met en cache · une seule ligne de logique dans le YAML

- `mise generate github-action --task ci --write` génère ce fichier.
- Renovate sait mettre à jour `mise.toml` : les versions des tools arrivent en PR, comme les dépendances npm.
- Changer de CI = changer l'enveloppe, pas le pipeline : la ligne utile reste `mise run build-all`.
- GitLab : pas d'action officielle, on prend l'image officielle de mise (`ghcr.io/jdx/mise:<version>-debian`, avec curl, git et les certificats). `MISE_DATA_DIR` dans le projet, pour que le cache GitLab garde les tools entre deux jobs ; la clé de cache suit `mise.toml` et `mise.lock`. Exemple tiré de la doc mise (« Continuous integration › GitLab CI »).
- Autre option GitLab : commiter `bin/mise` (`mise generate install-script`) et lancer `./bin/mise run build-all` sur n'importe quelle image Debian.
- Le repo de démo (`mise/demo`) a les deux fichiers, GitHub et GitLab.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…garantir que la CI télécharge les mêmes binaires, vérifiés, sans appeler l'API GitHub ?</p>
<div v-click class="oui s17">OUI</div>

---

<p class="eyebrow">CI · lockfile</p>
<h1><code>mise.lock</code> : versions, URLs et checksums</h1>

<div class="grid grid-cols-2 gap-6">
<div>

```bash
mise lock --platform linux-x64,macos-arm64
git add mise.lock
mise install --locked     # ou MISE_LOCKED=1
mise lock --bump          # monter les versions
```

<p class="small muted"><code>--locked</code> échoue si une URL manque pour la plateforme : aucun appel aux API GitHub ou aqua, donc plus de <i>rate limit</i> en CI.</p>

</div>
<div>

```toml
# mise.lock (généré, extrait réel)
lockfile_version = 5

[[tools.node]]
version = "24.24.0"
backend = "core:node"
specifiers = ["24"]

[tools.node."platforms.linux-x64"]
checksum = "sha256:dde10a3a9dc4…6ea937"
url = "https://nodejs.org/dist/v24.24.0/…"
```

</div>
</div>

<!--
Repères : `mise lock` résout sans installer · une entrée par plateforme · mise-action passe en `--locked` tout seul quand il voit un mise.lock

- C'est le `package-lock.json` des tools : même version sur tous les postes et en CI, vérifiée par checksum.
- `[settings] lockfile = true` pour que mise le crée et le tienne à jour tout seul.
-->

---
class: q
---

<p class="eyebrow">Est-ce que mise peut…</p>
<p class="question">…aller jusqu'à construire l'image de CI, et réduire la friction à zéro ?</p>
<div v-click class="oui s18">OUI</div>

---

<p class="eyebrow">CI · réduire encore les frictions</p>
<h1>Une seule source de vérité, de bout en bout</h1>

<div class="cards">
<div><b>Une image par projet</b><p><code>mise oci build</code> : une couche par tool, seule la couche modifiée est reconstruite.</p><div class="tags" style="margin:.4rem 0 0"><span class="tag t-exp">expérimental</span></div></div>
<div><b>Ne tester que l'impacté</b><p><code>mise run --affected test</code> avec <code>--affected-base origin/main</code>.</p></div>
<div><b>Sécurité en continu</b><p><code>mise audit --format sarif</code> vers GitHub code scanning.</p></div>
<div><b>Pas de dérive</b><p><code>mise.lock</code> + <code>--locked</code> + Renovate.</p></div>
<div><b>Pas de YAML métier</b><p>La CI appelle <code>mise run ci</code>. Point.</p></div>
<div><b>Configs vérifiées</b><p><code>mise tasks validate</code>, <code>mise fmt --check</code>.</p></div>
</div>

<!--
Repères : l'image de CI dérivée du mise.toml · seulement ce qui a changé · audit · lockfile · tout part du même fichier

- Pour aller plus loin : la même `mise run ci` tourne sur le poste, dans le devcontainer, dans l'image OCI, en CI.
-->

---

<p class="eyebrow">CI · ce que ça remplace</p>
<h1>Le pipeline n'est plus un deuxième projet</h1>

<div class="rip">
<span class="lbl">Remplace</span>
<s>actions/setup-node</s><s>setup-python</s><s>setup-terraform</s><s>curl | sh</s><s>scripts de CI</s><s class="part">Dockerfile de CI</s>
<span class="to"><span class="arr">→</span><b>mise-action + mise.lock</b></span>
</div>

<!--
Repères : une action setup-* par langage → une seule · les scripts de CI deviennent des tasks lançables en local
-->

---
layout: section
---

<p class="eyebrow">Démo</p>
<h1>Pour de vrai</h1>

<!--
**⏱ Démo : ~10 min.** Scénario complet et commandes : `mise/demo/README.md`.

Préparation : `./mise/demo/prepare.sh /tmp/mise-demo`, terminal en gros caractères, `mise activate` dans le shell. Avoir déjà lancé `mise install` une fois sur la machine (cache) : le réseau de salle n'aime pas Node + Python en direct.
-->

---

<p class="eyebrow">Démo · mise/demo</p>
<h1>La boutique : une API Node, un worker Python</h1>

<div class="steps">
<span class="n">1</span><b>Premier contact</b><span><code>mise install</code> refusé : il manque <code>API_TOKEN</code>, avec l'aide</span>
<span class="n">2</span><b>Tools et env</b><span>Node 24 ici, Python 3.13 là, <code>mise x node@22</code>, le profil <code>staging</code></span>
<span class="n">3</span><b>Les tasks</b><span>le cache <code>sources</code>, <code>deploy --help</code>, des tasks en fichiers, Node 22</span>
<span class="n">4</span><b>Le monorepo</b><span>une branche, <code>--affected --affected-explain</code> : l'API seule, puis les deux</span>
<span class="n">5</span><b>Deps et daemons</b><span><code>node_modules</code> supprimé et réinstallé tout seul, l'API en daemon</span>
<span class="n">6</span><b>Bootstrap et CI</b><span><code>bin/mise</code>, <code>mise.lock</code>, GitHub Actions et GitLab CI</span>
</div>

<p class="fixline">Un repo, un <code>mise.toml</code> par projet : pas de Makefile, pas de <code>.envrc</code>, pas de <code>nvm use</code>.</p>

<!--
Repères : annoncer les étapes, puis basculer sur le terminal · le README a une section « Questions probables » avec la commande pour répondre en direct

1. `mise install` → erreur « Required environment variable 'API_TOKEN' » + « Copie mise.local.toml.example… ». `cp`, relancer.
2. `mise ls --current`, `node --version`, `cd apps/worker && python --version`, `mise x node@22 -- node --version`, `mise -E staging env | grep LOG_LEVEL`.
3. `mise run //apps/api:build` deux fois (skipping), `mise run deploy --help`, `mise run deploy dev` (refusé), `mise run deploy staging --dry-run` (confirmation), `mise run rapport`, `mise run //apps/api:legacy-test`, `mise run check`.
4. Branche `v2` qui touche l'API : `mise run --affected --affected-base main --affected-explain --dry-run test` → l'API seule. Branche qui touche `data/` → les deux.
5. `rm -rf apps/api/node_modules && mise run //apps/api:test` : npm install relancé tout seul. `cd apps/api && mise daemons start api`, `curl localhost:3000/produits`, `mise daemons stop api`.
6. `mise generate install-script --write bin/mise`, `mise lock`, puis montrer `.github/workflows/ci.yml` et `.gitlab-ci.yml`.

Plan B si le réseau tombe : tout sauf l'étape 6 marche hors ligne une fois `mise install` fait.
-->

---
class: q final
---

<p class="eyebrow">Alors, est-ce que mise peut tout faire ?</p>
<div class="oui">OUI</div>

<!--
Repères : laisser l'écran parler deux secondes · puis la nuance
-->

---
class: q
---

<p class="eyebrow">Mais…</p>
<p class="question">…est-ce qu'il faut tout migrer lundi ?</p>
<div v-click class="non">non.</div>

<!--
Repères : la seule réponse « non » du talk · et elle est toute petite, mais elle compte
-->

---

<p class="eyebrow">Les limites, honnêtement</p>
<h1>Avant de tout remplacer</h1>

<div class="cards">
<div><b>L'expérimental bouge</b><p>Daemons, deps, secrets, OCI, cache distant : la syntaxe peut changer d'une version à l'autre.</p></div>
<div><b>Ça va très vite</b><p>Des sorties presque tous les jours. Épinglez la version (<code>bin/mise</code>, <code>min_version</code>) et lisez les dépréciations.</p></div>
<div><b>Un mainteneur principal</b><p>jdx et une communauté active, mais un <i>bus factor</i> à garder en tête.</p></div>
<div><b>La confiance</b><p>Un <code>mise.toml</code> exécute du code. <code>mise trust</code>, et le mode <code>paranoid</code> si besoin.</p></div>
<div><b>Windows</b><p>Bien supporté pour les tools et les tasks, partiel pour le reste (daemons, bootstrap remote).</p></div>
<div><b>Tout n'est pas à remplacer</b><p>Ansible à grande échelle, un vrai cache de build distribué : gardez-les si vous en avez besoin.</p></div>
</div>

<p class="fixline">Commencez par <code>[tools]</code> et <code>[tasks]</code>. Le reste viendra tout seul.</p>

<!--
Repères : expérimental = activez en connaissance de cause · épinglez · la confiance · migrer progressivement

- Ordre conseillé : tools (remplace asdf/nvm) → env (direnv) → tasks (Makefile) → lockfile en CI → le reste quand c'est stable.
-->

---

<svg class="ring-bg" viewBox="0 0 600 600" aria-hidden="true">
<defs>
<linearGradient id="or" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#7a4b0b"/><stop offset=".22" stop-color="#f7d77f"/><stop offset=".45" stop-color="#b07a12"/><stop offset=".62" stop-color="#fff0b3"/><stop offset=".82" stop-color="#c48a1a"/><stop offset="1" stop-color="#6b3f08"/>
</linearGradient>
<radialGradient id="braise" cx=".5" cy=".5" r=".5">
<stop offset=".55" stop-color="#ff7a1a" stop-opacity="0"/><stop offset=".72" stop-color="#ff7a1a" stop-opacity=".35"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/>
</radialGradient>
<filter id="feu" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<path id="inscription" d="M300,300 m-200,0 a200,200 0 1,1 400,0 a200,200 0 1,1 -400,0"/>
</defs>
<g transform="translate(0 120) scale(1 .6)">
<circle cx="300" cy="300" r="290" fill="url(#braise)"/>
<circle cx="300" cy="300" r="200" fill="none" stroke="url(#or)" stroke-width="58"/>
<circle cx="300" cy="300" r="226" fill="none" stroke="#fff6d0" stroke-opacity=".45" stroke-width="3"/>
<circle cx="300" cy="300" r="173" fill="none" stroke="#3b2205" stroke-opacity=".35" stroke-width="5"/>
<text class="ring-txt" filter="url(#feu)"><textPath href="#inscription" textLength="1250" lengthAdjust="spacing">[tools] · [env] · [tasks] · [deps] · [daemons] · [hooks] · [bootstrap] · mise.lock ·</textPath></text>
</g>
</svg>

<p class="eyebrow">Récapitulatif</p>
<h1>Un fichier pour les contrôler tous !</h1>

<table class="map">
<thead><tr><th>Besoin</th><th>Avant</th><th>Avec mise</th><th>Statut</th></tr></thead>
<tbody>
<tr><td>Versions des outils</td><td class="rm">asdf, nvm, pyenv, devbox, brew</td><td class="cmd"><code>[tools]</code>, <code>mise use</code></td><td><span class="tag t-ok">stable</span></td></tr>
<tr><td>Variables d'environnement</td><td class="rm">direnv, dotenv</td><td class="cmd"><code>[env]</code>, <code>required</code></td><td><span class="tag t-ok">stable</span></td></tr>
<tr><td>Commandes du projet</td><td class="rm">Make, Task, just, npm scripts</td><td class="cmd"><code>[tasks]</code>, <code>mise run</code></td><td><span class="tag t-ok">stable</span></td></tr>
<tr><td>Installation des dépendances</td><td class="rm">hooks git, fichiers témoins</td><td class="cmd"><code>[deps]</code></td><td><span class="tag t-exp">expérimental</span></td></tr>
<tr><td>Services locaux</td><td class="rm">process-compose, docker compose</td><td class="cmd"><code>[daemons]</code></td><td><span class="tag t-exp">expérimental</span></td></tr>
<tr><td>Onboarding projet</td><td class="rm">setup.sh, README</td><td class="cmd"><code>bin/mise</code>, <code>[hooks]</code></td><td><span class="tag t-ok">stable</span></td></tr>
<tr><td>Poste de travail, dotfiles</td><td class="rm">chezmoi, stow, Brewfile</td><td class="cmd"><code>mise bootstrap</code>, <code>[dotfiles]</code></td><td><span class="tag t-ok">stable</span></td></tr>
<tr><td>Parc de machines</td><td class="rm">Ansible (en partie)</td><td class="cmd"><code>bootstrap remote</code>, <code>pull</code></td><td><span class="tag t-ok">stable</span></td></tr>
<tr><td>CI reproductible</td><td class="rm">setup-*, scripts de CI</td><td class="cmd"><code>mise.lock</code>, mise-action</td><td><span class="tag t-ok">stable</span></td></tr>
</tbody>
</table>

<!--
Repères : la slide à prendre en photo · stable vs expérimental · tout tient dans mise.toml

- Statuts vérifiés sur mise 2026.12.6.
-->

---
layout: center
class: text-center
---

<h1>Merci !</h1>
<p class="muted">Est-ce que vous avez des questions ? <span style="color:var(--oui);font-weight:800">OUI.</span></p>

<div style="display:flex;gap:1.2rem;align-items:center;justify-content:center;margin-top:1.5rem">
<div style="background:#fff;border:1px solid var(--line);border-radius:10px;padding:.8rem"><svg viewBox="0 0 29 29" role="img" aria-label="QR code vers le support du talk" style="width:9rem;height:9rem;display:block"><path stroke="#1d1a16" d="M0 0.5h7M8 0.5h2M12 0.5h1M15 0.5h6M22 0.5h7M0 1.5h1M6 1.5h1M8 1.5h1M12 1.5h1M14 1.5h2M18 1.5h1M22 1.5h1M28 1.5h1M0 2.5h1M2 2.5h3M6 2.5h1M10 2.5h1M13 2.5h3M18 2.5h2M22 2.5h1M24 2.5h3M28 2.5h1M0 3.5h1M2 3.5h3M6 3.5h1M8 3.5h2M11 3.5h1M17 3.5h3M22 3.5h1M24 3.5h3M28 3.5h1M0 4.5h1M2 4.5h3M6 4.5h1M10 4.5h1M12 4.5h2M19 4.5h1M22 4.5h1M24 4.5h3M28 4.5h1M0 5.5h1M6 5.5h1M12 5.5h1M14 5.5h1M17 5.5h3M22 5.5h1M28 5.5h1M0 6.5h7M8 6.5h1M10 6.5h1M12 6.5h1M14 6.5h1M16 6.5h1M18 6.5h1M20 6.5h1M22 6.5h7M8 7.5h1M11 7.5h1M13 7.5h7M0 8.5h1M2 8.5h2M5 8.5h3M9 8.5h1M11 8.5h8M22 8.5h1M25 8.5h1M27 8.5h2M1 9.5h1M5 9.5h1M7 9.5h1M9 9.5h4M19 9.5h1M22 9.5h3M28 9.5h1M1 10.5h1M4 10.5h1M6 10.5h2M9 10.5h1M14 10.5h1M16 10.5h3M20 10.5h2M23 10.5h2M26 10.5h2M4 11.5h2M7 11.5h1M9 11.5h2M12 11.5h3M22 11.5h1M28 11.5h1M1 12.5h4M6 12.5h1M9 12.5h2M12 12.5h1M15 12.5h1M17 12.5h1M21 12.5h1M23 12.5h1M25 12.5h2M1 13.5h3M5 13.5h1M7 13.5h1M9 13.5h3M13 13.5h1M15 13.5h3M19 13.5h1M22 13.5h1M26 13.5h3M1 14.5h3M6 14.5h1M8 14.5h1M11 14.5h2M14 14.5h1M19 14.5h3M26 14.5h3M0 15.5h3M7 15.5h1M10 15.5h1M12 15.5h2M20 15.5h3M27 15.5h1M3 16.5h6M10 16.5h3M16 16.5h1M18 16.5h1M21 16.5h1M23 16.5h3M27 16.5h1M1 17.5h2M5 17.5h1M8 17.5h2M11 17.5h1M13 17.5h1M15 17.5h1M17 17.5h1M20 17.5h1M23 17.5h1M25 17.5h3M0 18.5h1M2 18.5h6M10 18.5h3M15 18.5h2M23 18.5h2M26 18.5h1M3 19.5h2M7 19.5h1M9 19.5h1M11 19.5h2M17 19.5h1M20 19.5h5M26 19.5h1M1 20.5h2M6 20.5h3M10 20.5h1M12 20.5h2M15 20.5h4M20 20.5h7M8 21.5h2M12 21.5h3M16 21.5h3M20 21.5h1M24 21.5h5M0 22.5h7M8 22.5h1M10 22.5h2M13 22.5h1M16 22.5h1M19 22.5h2M22 22.5h1M24 22.5h2M27 22.5h1M0 23.5h1M6 23.5h1M8 23.5h4M18 23.5h1M20 23.5h1M24 23.5h2M27 23.5h1M0 24.5h1M2 24.5h3M6 24.5h1M10 24.5h1M12 24.5h1M14 24.5h1M17 24.5h1M20 24.5h5M26 24.5h2M0 25.5h1M2 25.5h3M6 25.5h1M8 25.5h3M12 25.5h7M20 25.5h2M23 25.5h3M28 25.5h1M0 26.5h1M2 26.5h3M6 26.5h1M8 26.5h3M14 26.5h1M17 26.5h1M23 26.5h1M26 26.5h1M28 26.5h1M0 27.5h1M6 27.5h1M9 27.5h2M13 27.5h1M16 27.5h1M19 27.5h5M25 27.5h1M27 27.5h1M0 28.5h7M8 28.5h2M12 28.5h4M19 28.5h3M25 28.5h1M27 28.5h1"/></svg>
</div>
<p class="muted" style="margin:0;text-align:left;font-family:Archivo,sans-serif">Le support, pour relire :<br><b style="color:var(--accent)">wihrt.github.io/talks/mise</b><br><span class="small">La doc : <b>mise.jdx.dev</b></span></p>
</div>

<!--
**Questions probables**
- « Et asdf, je peux garder mes `.tool-versions` ? » → oui, mise les lit tels quels.
- « mise ou devbox / Nix ? » → Nix est plus hermétique ; mise est plus simple et n'a pas besoin du store Nix. Pour la plupart des équipes, mise suffit.
- « mise ou just / Taskfile ? » → la différence, c'est que les tasks tournent avec les tools et l'env du projet, sans rien installer d'autre.
- « Ça marche sous Windows ? » → tools, env et tasks oui ; daemons et bootstrap remote, partiellement.
- « Et la sécurité d'un mise.toml qui exécute du code ? » → `mise trust`, le mode paranoid, et les tasks en bac à sable (`deny_net`).
- « C'est maintenu par une seule personne ? » → principalement jdx, avec une communauté active et des sponsors. Épinglez la version.
-->
