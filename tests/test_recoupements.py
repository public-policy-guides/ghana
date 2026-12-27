"""Recoupement des séries de rendement du MoF avec les autres sources officielles (GUI-50).

Lit le cache des séries (data/seriescache/, socle.cache) : agrégats du MoF versés depuis
data/revenue-yield.csv (scripts/cache_recettes_mof.py) et relevés documentaires (data/releves/,
ppg-manual-series refresh). Deux sortes d'assertions :

- concordances : à l'arrondi des valeurs publiées (FMI au million : 0,5 M ; CSV du MoF au dixième :
  0,05 M) ; elles sont aussi déclarées `controle_de` dans catalog.yml (contrôle `cross-checks`) ;
- écarts connus et NON expliqués (aucune table de passage publiée) : figés à la valeur, au dixième de
  million, pour que tout changement de source se voie. Les figer n'est pas les expliquer.
"""

import csv
from pathlib import Path

import pytest
from ppg_core import cache

RACINE = Path(__file__).resolve().parents[1]
DOSSIER = RACINE / "data" / "seriescache"
ARRONDI_FMI = 0.5 + 0.05          # demi-unité du million (FMI) + demi-unité du dixième (CSV du MoF)


def serie(sid: str) -> dict[str, float]:
    return {r["periode"]: float(r["valeur"]) for r in cache.lire(sid, DOSSIER) if r["valeur"]}


def ecart(a: str, b: str, an: str) -> float:
    return round(serie(a)[an] - serie(b)[an], 1)


def test_cache_mof_synchronise_avec_le_csv():
    with (RACINE / "data" / "revenue-yield.csv").open(encoding="utf-8") as f:
        rows = {r["annee"]: r for r in csv.DictReader(f)}
    for sid, col in [("gh-mof-impots-directs", "taxes_income_property"),
                     ("gh-mof-biens-services", "taxes_domestic_goods_services"),
                     ("gh-mof-taxes-echanges", "taxes_international_trade"),
                     ("gh-mof-tva", "vat"), ("gh-mof-nhil", "nhil")]:
        assert serie(sid) == {an: float(r[col]) for an, r in rows.items() if r[col]}, sid


@pytest.mark.parametrize("fmi,mof", [("gh-fmi-impots-directs", "gh-mof-impots-directs"),
                                     ("gh-fmi-taxes-echanges", "gh-mof-taxes-echanges")])
@pytest.mark.parametrize("an", ["2024", "2025"])
def test_concordance_fmi_mof(fmi, mof, an):
    assert abs(serie(fmi)[an] - serie(mof)[an]) <= ARRONDI_FMI


@pytest.mark.parametrize("an", ["2024", "2025"])
def test_total_fmi_somme_des_postes_et_mof_net_des_remboursements(an):
    fmi = sum(serie(s)[an] for s in ("gh-fmi-impots-directs", "gh-fmi-impots-indirects", "gh-fmi-taxes-echanges"))
    assert fmi == serie("gh-fmi-impots-total")[an]
    with (RACINE / "data" / "revenue-yield.csv").open(encoding="utf-8") as f:
        r = next(x for x in csv.DictReader(f) if x["annee"] == an)
    brut = sum(float(r[c]) for c in ("taxes_income_property", "taxes_domestic_goods_services",
                                     "taxes_international_trade"))
    # MoF : Tax Revenue = somme des trois agrégats + Tax Refunds (négatif) ; à l'arrondi du CSV
    assert abs(brut + float(r["tax_refunds"]) - float(r["tax_revenue"])) <= 0.15


# écarts non expliqués, figés (source − MoF, millions de GH¢)
ECARTS = [
    ("gh-fmi-impots-indirects", "gh-mof-biens-services", "2024", -3075.2),
    ("gh-fmi-impots-indirects", "gh-mof-biens-services", "2025", 1577.9),
    ("gh-wga-impots-directs", "gh-mof-impots-directs", "2024", -5699.3),
    ("gh-wga-nhil", "gh-mof-nhil", "2024", 7.4),
    ("gh-gra-tva", "gh-mof-tva", "2024", -463.8),
    ("gh-gra-tva", "gh-mof-tva", "2025", -3749.2),
]


@pytest.mark.parametrize("source,mof,an,attendu", ECARTS)
def test_ecarts_connus_non_expliques(source, mof, an, attendu):
    assert ecart(source, mof, an) == attendu


def test_wga_tva_non_isolee():
    """WGA 2024 : pas de ligne TVA ; « General Taxes on Goods and Services » + « Customs and Other Import
    Duties » contre TVA + taxes sur le commerce extérieur du MoF (TVA à l'import rangée avec les douanes ?
    lecture non énoncée par le document)."""
    wga = serie("gh-wga-taxes-generales-biens-services")["2024"] + serie("gh-wga-droits-douane")["2024"]
    mof = serie("gh-mof-tva")["2024"] + serie("gh-mof-taxes-echanges")["2024"]
    assert round(wga - mof, 1) == 125.2
