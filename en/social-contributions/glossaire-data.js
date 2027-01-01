// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "approved-scheme": {
  "definition": "Under the National Pensions Act, the social security scheme and any existing scheme under the Act, which count as approved for ascertaining chargeable income under the income tax law; the Income Tax Act, 2015 (s. 96) speaks of an \"approved retirement fund\", that is the Trust or a registered occupational, provident fund or personal pension scheme.",
  "source": "National Pensions Act, 2008 (Act 766), s. 89(3)",
  "terme": "Approved scheme"
 },
 "first-tier": {
  "definition": "The mandatory first tier of the pension scheme, operated by the Trust (SSNIT), to which the employer remits 13.5 per cent of the worker's salary out of the total contribution of 18.5 per cent; 2.5 percentage points of it are transferred to the National Health Insurance Fund.",
  "source": "National Pensions Act, 2008 (Act 766), ss. 1(a), 3(3)(a), 63(1), 63(4)",
  "terme": "First tier mandatory basic national social security scheme"
 },
 "maximum-insurable-earnings": {
  "definition": "The monthly amount, determined periodically by the Trust in consultation with the Board of the Authority and published in a SSNIT public notice, above which the first-tier contribution cannot rise: it may not exceed 13.5 per cent of this amount.",
  "source": "National Pensions Act, 2008 (Act 766), s. 63(3)",
  "terme": "Maximum insurable earnings"
 },
 "minimum-contribution": {
  "definition": "The floor on contributions, set by reference to the approved monthly equivalent of the national daily minimum wage: 18.5 per cent of it for the total contribution (s. 3(4)) and 13.5 per cent of it for the first tier (s. 63(2)).",
  "source": "National Pensions Act, 2008 (Act 766), ss. 3(4), 63(2)",
  "terme": "Minimum contribution"
 },
 "national-health-insurance-fund": {
  "definition": "The fund to which 2.5 percentage points of the 13.5 per cent first-tier contribution are deducted and transferred.",
  "source": "National Pensions Act, 2008 (Act 766), s. 63(4)",
  "terme": "National Health Insurance Fund"
 },
 "npra": {
  "acronyme": "NPRA",
  "definition": "The body corporate established by section 5 of the National Pensions Act, 2008, called the Authority in the Act; the Trust consults its Board when it determines the maximum amount on which the first-tier contribution is computed.",
  "source": "National Pensions Act, 2008 (Act 766), ss. 5(1), 211 (\"Authority\")",
  "terme": "National Pensions Regulatory Authority"
 },
 "salary": {
  "definition": "The base on which the worker's and the employer's contributions are computed (ss. 3(1)-(2)): the emoluments earned while on duty and paid or payable in cash at fixed or determinable intervals, including paid leave and any prescribed cost-of-living allowance, but not presents from the employer, food concessions, house rent, overtime or travelling allowances, bonuses, commissions or similar allowances.",
  "source": "National Pensions Act, 2008 (Act 766), s. 211 (\"salary\")",
  "terme": "Salary"
 },
 "second-tier": {
  "definition": "The mandatory second tier, fully funded and privately managed, to which the employer remits 5 per cent of the worker's salary, out of the total contribution of 18.5 per cent, to approved trustees of occupational pension schemes.",
  "source": "National Pensions Act, 2008 (Act 766), ss. 1(b), 3(3)(b), 96(1)",
  "terme": "Second tier mandatory occupational pension scheme"
 },
 "ssnit": {
  "acronyme": "SSNIT",
  "definition": "The body corporate, called the Trust in the legislation, under which the basic national social security scheme (first tier) operates; Act 766 (s. 212(4)) transfers to it the assets and liabilities of the scheme run under the Social Security Law, 1991 (P.N.D.C.L. 247).",
  "source": "National Pensions Act, 2008 (Act 766), ss. 30(1), 32(1), 211 (\"Trust\")",
  "terme": "Social Security and National Insurance Trust"
 },
 "third-tier": {
  "definition": "The voluntary third tier, fully funded and privately managed, made up of provident fund and personal pension schemes; contributions not exceeding 16.5 per cent of the contributor's monthly income are treated as deductible income for income tax.",
  "source": "National Pensions Act, 2008 (Act 766), ss. 1(c), 112(2)",
  "terme": "Voluntary provident fund and personal pension scheme"
 },
 "three-tier-pension-scheme": {
  "definition": "The pension system established by the National Pensions Act, 2008 (Act 766), made up of a mandatory basic national social security scheme, a mandatory occupational pension scheme and voluntary provident fund and personal pension schemes.",
  "source": "National Pensions Act, 2008 (Act 766), s. 1",
  "terme": "Contributory three-tier pension scheme"
 }
}
;
// <<< glossaire-json
(function () {
  if (document.getElementById("glossaire-infobulles")) return;
  const bloc = document.createElement("script");
  bloc.type = "application/json";
  bloc.id = "glossaire-infobulles";
  bloc.textContent = JSON.stringify(SOCLE_GLOSSAIRE);
  document.head.appendChild(bloc);
})();
