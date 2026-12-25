# Guide des politiques publiques — Ghana

Deux dispositifs rédigés : la TVA et l'impôt sur le revenu des personnes physiques résidentes. Chaque
valeur est datée et renvoyée à son texte ; le statut de chaque étape est dans `dispositifs/*.yml`.
Les documents cités ne sont pas versionnés : chaque référence donne l'adresse publique du texte.
Les notes de travail (`docs/notes/`) et le dossier de sources sont chiffrés (git-crypt).

Recueil multi-volumes (en) sur les politiques sociales et fiscales : Ghana,
rangé selon la séquence des comptes nationaux (gabarit `sequence-comptes`).

Site : <https://public-policy-guides.github.io/ghana/> · sources : <https://github.com/public-policy-guides/ghana>.

Volumes : `vat` (partie III), `income-tax` (partie IV).

## Rendu

```bash
uv sync --extra site
uv run ppg-structure --manifest structure-en.yml --root site
uv run ppg-assemble --manifest structure-en.yml --root site
```

Le site assemblé est dans `local_site/`.

## Organisation

- `structure-<langue>.yml` : manifeste d'une édition (parties, volumes, chapitres).
- `site/<langue>/<volume>/` : un livre Quarto par volume.
- `glossaire.yml` : glossaire du recueil (annexes et infobulles des volumes).
- `dispositifs/*.yml` : chronologie de chaque dispositif, étape par étape, avec ses textes.
