"""Rendement de la TVA, des prélèvements associés, de l'IR et des accises, 2013-2025.

Lit, pour chaque année, la colonne « Prov. Outturn » (à défaut « Prov. Q1-Q4 ») du tableau 2
(« Revenue ») du classeur Fiscal Data janvier-décembre du ministère des Finances, et le PIB nominal
de la GSS (StatsBank, AGDP_Production). Valeurs lues, jamais révisées : chaque année vient du
classeur de cette année-là (exécution provisoire).

Sortie : data/revenue-yield.csv (millions de GH¢ et parts en %).
Usage : uv run --with openpyxl python scripts/rendement_recettes.py
"""

from __future__ import annotations

import csv
import glob
import re
from pathlib import Path

import openpyxl

CORPUS = Path.home() / "data/policy-guides-sources/ghana/corpus"
SORTIE = Path(__file__).resolve().parents[1] / "data" / "revenue-yield.csv"

# libellé du classeur -> variable ; on prend la 1re ligne numérique après « VAT » pour
# Domestic/External, et la 1re occurrence pour les autres.
LIGNES = {
    "TAX REVENUE": "tax_revenue",
    "Personal": "personal",
    "PAYE": "paye",
    "Self Employed": "self_employed",
    "VAT": "vat",
    "National Health Insurance Levy (NHIL)": "nhil",
    "GETFund Levy": "getfund",
    "Tax Refunds": "tax_refunds",
    # 2013-2015 : ligne comptée dans « TAX REVENUE » (taxes on international trade)
    "Import Exemptions": "import_exemptions",
    # agrégats du tableau, pour le recoupement avec le FMI (tests/test_recoupements.py)
    "TAXES ON INCOME & PROPERTY": "taxes_income_property",
    "TAXES ON DOMESTIC GOODS AND SERVICES": "taxes_domestic_goods_services",
    "TAXES ON INTERNATIONAL TRADE": "taxes_international_trade",
    # accises et prélèvements sur produits (volume excise, GUI-51) ; « Excises » = Excise Duty +
    # Petroleum Tax ; « ESLA Proceeds » est rangée par le MoF en « Other revenue », hors
    # « TAX REVENUE » (ligne absente des classeurs 2013-2015)
    "Excises": "excises",
    "Excise Duty": "excise_duty",
    "Petroleum Tax": "petroleum_tax",
    "ESLA Proceeds": "esla",
    "Communication Service Tax": "cst",
}


def colonne_annuelle(lignes: list[tuple], an: int | None = None) -> int:
    """Colonne de l'exécution provisoire de l'année `an`. Le classeur 2013 porte aussi, en tête,
    « 2012 Prov Outturn » : une colonne dont l'en-tête nomme une autre année est écartée."""
    entetes = lignes[1:6]
    n = max(len(r) for r in entetes)
    cellules = [" ".join(str(r[j]).strip() for r in entetes if j < len(r) and r[j] is not None)
                for j in range(n)]

    def autre_annee(c: str) -> bool:
        return an is not None and any(int(y) != an for y in re.findall(r"(?<![\d-])(20\d\d)(?![\d-])", c))

    for motif in (r"\bProv\.?\b.*\bOutturn\b", r"\bProv\.?\b.*\bQ1-Q4\b"):
        for j, c in enumerate(cellules):
            if re.search(motif, c) and not autre_annee(c):
                return j
    raise ValueError("colonne annuelle introuvable")


def lire(fichier: str) -> dict[str, float]:
    ws = openpyxl.load_workbook(fichier, read_only=True, data_only=True)["Revenue"]
    lignes = list(ws.iter_rows(min_row=1, max_row=80, values_only=True))
    j = colonne_annuelle(lignes, int(Path(fichier).name[:4]))
    out: dict[str, float] = {}
    apres_vat = False
    # libellés en colonne A, ou B (classeurs 2013-2016 et 2018)
    k = 1 if any(r and len(r) > 1 and r[1] == "TAX REVENUE" for r in lignes) else 0
    for r in lignes[6:]:
        lib = str(r[k]).strip() if r and len(r) > k and r[k] else ""
        val = r[j] if j < len(r) else None
        if not isinstance(val, (int, float)):
            continue
        if lib == "VAT":
            apres_vat = True
        elif apres_vat and lib in ("Domestic", "External") and f"vat_{lib.lower()}" not in out:
            out[f"vat_{lib.lower()}"] = val / 1e6
            continue
        var = LIGNES.get(lib)
        if var and var not in out:
            out[var] = val / 1e6
    return out


def pib() -> dict[int, float]:
    f = CORPUS / "statsbank/agdp_production_toutes_annees.csv"
    with open(f, encoding="utf-8-sig") as fh:
        rd = csv.DictReader(fh)
        col = "Nominal GDP (current prices) Overall GDP"
        # « 2024* » révisé, « 2025** » provisoire (GSS) ; valeurs en GH¢ -> millions
        return {int(r["Year"].rstrip("*")): float(r[col]) / 1e6
                for r in rd if r.get(col) not in (None, "", "..")}


def main() -> None:
    gdp = pib()
    rangs = []
    # classeurs de l'année entière : « jan-dec », ou « provisional » (2013) ; pas « jan-jul »
    fichiers = [f for f in sorted(glob.glob(str(CORPUS / "mof/20*-fiscal-data-*.xlsx")))
                if "jan-dec" in f or Path(f).name.startswith("2013-")]
    for f in fichiers:
        an = int(Path(f).name[:4])
        d = lire(f)
        if "paye" not in d and "personal" in d and "self_employed" in d:
            # 2013-2021 : « Personal » (PAYE) et « Self Employed » sont deux lignes sœurs
            # (Taxes on income & property = Personal + Self Employed + Companies + ... ; vérifié
            # sur 2019 et sur 2013-2017). À partir de 2022, « Personal » est le total, avec PAYE en sous-ligne.
            d["paye"] = d["personal"]
            d["personal"] = d["personal"] + d["self_employed"]
            d["paye_note"] = "PAYE = line Personal; personal = Personal + Self Employed"
        d["annee"] = an
        d["fichier"] = Path(f).name
        d["gdp"] = gdp.get(an)
        rangs.append(d)
    champs = ["annee", "tax_revenue", "tax_refunds", "vat", "vat_domestic", "vat_external", "nhil",
              "getfund", "import_exemptions", "personal", "paye", "self_employed",
              "taxes_income_property", "taxes_domestic_goods_services", "taxes_international_trade",
              "gdp", "fichier", "paye_note",
              # colonnes ajoutées en fin de fichier (GUI-51) : les colonnes antérieures ne bougent pas
              "excises", "excise_duty", "petroleum_tax", "esla", "cst"]
    SORTIE.parent.mkdir(exist_ok=True)
    with open(SORTIE, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=champs, extrasaction="ignore")
        w.writeheader()
        for d in rangs:
            w.writerow({k: (round(v, 1) if isinstance(v, float) else v) for k, v in d.items()})
    print(f"{len(rangs)} années -> {SORTIE}")


if __name__ == "__main__":
    main()
