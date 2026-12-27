"""Verse au cache des séries (data/seriescache/) les agrégats du MoF comparés aux autres sources.

Lit data/revenue-yield.csv (tiré des classeurs Fiscal Data par scripts/rendement_recettes.py) et
écrit une série par colonne comparée, pour le contrôle `cross-checks` de ppg-verify-all
(catalog.yml, `controle_de`) et tests/test_recoupements.py. Aucun calcul : valeurs du CSV.

Usage : uv run --all-extras python scripts/cache_recettes_mof.py
"""

from __future__ import annotations

import csv
from pathlib import Path

from ppg_core import cache

RACINE = Path(__file__).resolve().parents[1]
CSV = RACINE / "data" / "revenue-yield.csv"

# série du cache -> (colonne du CSV, libellé de la ligne du classeur)
SERIES = {
    "gh-mof-impots-directs": ("taxes_income_property", "TAXES ON INCOME & PROPERTY"),
    "gh-mof-biens-services": ("taxes_domestic_goods_services", "TAXES ON DOMESTIC GOODS AND SERVICES"),
    "gh-mof-taxes-echanges": ("taxes_international_trade", "TAXES ON INTERNATIONAL TRADE"),
    "gh-mof-tva": ("vat", "VAT"),
    "gh-mof-nhil": ("nhil", "National Health Insurance Levy (NHIL)"),
}


def lignes(colonne: str, libelle: str) -> list[dict]:
    with CSV.open(encoding="utf-8") as f:
        return [{"periode": r["annee"], "valeur": r[colonne], "base": "",
                 "source": f"MoF, Fiscal Data {r['annee']} ({r['fichier']}), feuille Revenue, "
                           f"exécution provisoire, ligne « {libelle} »"}
                for r in csv.DictReader(f) if r.get(colonne)]


def main() -> None:
    for sid, (col, lib) in SERIES.items():
        p = cache.ecrire(sid, lignes(col, lib), RACINE / "data" / "seriescache")
        print(f"{sid} -> {p.relative_to(RACINE)}")


if __name__ == "__main__":
    main()
