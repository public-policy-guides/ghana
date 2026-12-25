"""Garde-fous minimaux du contenu publié (sans rendu, sans réseau)."""

import json
import re
from pathlib import Path

import yaml

RACINE = Path(__file__).resolve().parents[1]
PUBLIC = [p for p in (RACINE / "site").rglob("*")
          if p.suffix in {".qmd", ".json"} and "_site" not in p.parts and ".quarto" not in p.parts
          and "_gen" not in p.parts] + sorted((RACINE / "dispositifs").glob("*.yml"))
SECONDAIRES = re.compile(r"southmod|ey global tax news|globaltaxnews\.ey\.com|@ey-", re.I)


def test_dispositifs_lisibles():
    for p in sorted((RACINE / "dispositifs").glob("*.yml")):
        assert isinstance(yaml.safe_load(p.read_text(encoding="utf-8")), dict), p.name


def test_references_valides_et_uniques():
    for p in sorted((RACINE / "site").glob("*/*/references.json")):
        ids = [r["id"] for r in json.loads(p.read_text(encoding="utf-8"))]
        assert len(ids) == len(set(ids)), p


def test_pas_de_source_secondaire_publique():
    fautifs = [str(p.relative_to(RACINE)) for p in PUBLIC if SECONDAIRES.search(p.read_text(encoding="utf-8"))]
    assert not fautifs, fautifs
