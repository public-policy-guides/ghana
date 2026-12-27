# Consignes pour les agents — repères socio-fiscaux : Ghana

Renvois seulement : le contenu vit dans le README, les notes et le socle. Règles générales (sources, rendre compte,
autonomie, commits, décisions à l'auteur) : `~/.pi/agent/AGENTS.md` et `../core/docs/conventions/rendre-compte.md`,
sans copie ici.

- **Démarrer une session** : `uv run ppg-session start .`
- **Backlog** : `docs/notes/backlog.md` (chiffré). Tout report y va, jamais seulement dans la conversation.
- **Présentation, installation, usage** : `README.md`.
- **Sources et corpus** : `${POLICY_GUIDES_SOURCES}/ghana`, soit `~/data/policy-guides-sources/ghana` (dépôt privé `benjello/policy-guides-sources-ghana`).
- **Agents** : génériques du socle, câblés par `socle.toml` (`ppg-agents --configure .`) ; ne jamais éditer les fichiers
  générés (`.claude/agents/`, `opencode.json`, `.pi/settings.json`). Convention :
  `../core/docs/conventions/socle-et-surcharges.md`.
- **Structure** : `structure-en.yml` ; `ppg-structure` en tire les `_quarto.yml` (convention
  `../core/docs/conventions/structure-volume.md`).
- **Données d'enquête** : aucune analyse de lot dans ce dépôt public ; fiche « données » du pays dans le dépôt privé
  roadmap, `docs/notes/donnees/ghana/` (décisions 3 b et Q134 a du 27/12), par PR que roadmap fusionne.

## Particularités du dépôt

Dépôt public. **Rien de lisible en clair ne doit compromettre un individu ni exposer la démarche** (convention
`../core/docs/conventions/chiffrement.md`). Trois régimes :

- **en clair** : pages (`site/`), `dispositifs/*.yml`, glossaire, références — n'y citer que l'adresse publique d'un
  texte, sans mention de personne, de session ni de la façon dont un document a été obtenu ;
- **versionnés mais chiffrés (git-crypt, `.gitattributes`)** : `docs/notes/`, `sources/registre.yml`,
  `sources/tiers/provenance.yml`, `sources/tiers/ocr/` ; un clone sans clé les voit en binaire : ne pas les éditer ;
- **locaux, gitignorés** : documents de tiers (`sources/tiers/*.pdf`, `*.html`) et `.claude/`.

Noms de fichiers et messages de commit lisibles par tous : neutres sur tout ce qui touche aux notes.

- **Pas de source secondaire dans un contenu public** quand le texte officiel existe (ni cabinets EY, PwC, KPMG…, ni
  SOUTHMOD) : on cite l'Act, le LI, la Gazette ou le document de la GRA ou du ministère ; la piste se note dans
  `docs/notes/` (convention `../core/docs/conventions/sources-tierces.md`).
- **Langue** : édition anglaise seule ; vocabulaire tiré des textes officiels ghanéens.
- Python : toujours `uv run`.
