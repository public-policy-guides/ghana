# Consignes pour les agents — repères socio-fiscaux : Ghana

Dépôt de rédaction du recueil « repères » (Ghana) sur le socle `socle-socio-fiscal`.
Dépôts voisins : `jordan`. **Un seul dépôt**, destiné à être public.

**Rien de lisible en clair ne doit compromettre un individu ni exposer la démarche.** Trois régimes :

- **en clair** : pages (`site/`), `dispositifs/*.yml`, glossaire, références — n'y citer que l'adresse publique
  d'un texte, sans mention de personne, de session ni de la façon dont un document a été obtenu ;
- **versionnés mais chiffrés (git-crypt, `.gitattributes`)** : `docs/notes/` (backlog, notes de dépouillement,
  comparaisons avec les sources secondaires), `sources/registre.yml`, `sources/tiers/provenance.yml`,
  `sources/tiers/ocr/` ; lisibles après `git-crypt unlock <clé>` (clé hors dépôt, chez le responsable) ;
- **locaux, gitignorés** : documents de tiers (`sources/tiers/*.pdf`, `*.html`) et `.claude/`.

Les noms de fichiers et les messages de commit restent lisibles par tous : noms neutres, messages neutres sur
tout ce qui touche aux notes. Un clone sans clé voit les fichiers chiffrés comme binaires ; ne pas les éditer.

## Invariants

- **Toujours `uv run`** pour Python.
- **Pas de source secondaire dans un contenu public** (pages, `dispositifs/`, références) quand le texte officiel
  existe : ni cabinets (EY, PwC, KPMG…), ni SOUTHMOD. Elles servent à trouver les textes ; on cite le texte officiel
  (Act, LI, Gazette, document de la GRA ou du ministère). La piste se note dans la zone chiffrée (`docs/notes/`).
- **Aucune affirmation sans source vérifiée.** Un chiffre n'entre dans une page que si sa source
  est vérifiée (page ou PDF ouvert) ; les sources et leurs statuts sont tenus dans le dépôt de
  sources, pas ici.
- **Le manifeste est la structure** : `structure-<langue>.yml` ; `ppg-structure` en tire les
  `_quarto.yml` et l'accueil. Ne pas éditer les `_quarto.yml` à la main.
- **Titres et vocabulaire non français** : propositions à relire par un locuteur du pays ; ne
  rien inventer sans source (texte officiel dans la langue).
- **Agents du socle** : déclarés dans `socle.toml`, configurés par `ppg-agents --configure .` ;
  ne jamais éditer `.claude/agents/`, `opencode.json` ni `.pi/settings.json` à la main.
- **Backlog** : `docs/notes/backlog.md` (chiffré), à tenir à chaque point d'arrêt.
- **Ne committe pas** sans relecture humaine, sauf consigne explicite.
