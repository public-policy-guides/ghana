// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "co-responsibility": {
  "definition": "An undertaking asked of beneficiary households: school enrolment of children, registration with the National Health Insurance Scheme, birth registration and vaccination, and no child trafficking.",
  "source": "Eligibility Criteria – LEAP Ghana",
  "terme": "co-responsibility"
 },
 "e-zwich": {
  "definition": "The biometric payment system of the Ghana Interbank Payment and Settlement Systems through which the LEAP grant is paid.",
  "source": "Eligibility Criteria – LEAP Ghana",
  "terme": "e-zwich"
 },
 "extreme-poverty": {
  "definition": "A standard of living too low to meet basic nutritional needs even if the whole budget of the household were spent on food (Act 1148, s. 67).",
  "source": "Social Protection Act, 2025 (Act 1148), s. 67",
  "terme": "extreme poverty"
 },
 "gnhr": {
  "acronyme": "GNHR",
  "definition": "The National Household Registry, a unit of the research and statistics directorate of the Ministry, from whose database every social protection programme identifies its beneficiaries; it is updated every five years in line with the Ghana Living Standards Survey (Act 1148, ss. 10-12).",
  "source": "Social Protection Act, 2025 (Act 1148), ss. 10-12",
  "terme": "Ghana National Household Registry"
 },
 "leap": {
  "acronyme": "LEAP",
  "definition": "The cash transfer programme of the Ministry of Gender, Children and Social Protection, which pays a bi-monthly grant to extremely poor households with a vulnerable member; started in 2008, it is named in law for the first time by the Social Protection Act, 2025 (Act 1148), which lists it among the flagship programmes.",
  "source": "Social Protection Act, 2025 (Act 1148), s. 14 ; Second Schedule",
  "terme": "Livelihood Empowerment Against Poverty programme"
 },
 "leap-indexation": {
  "definition": "The guidelines the Minister, with the Minister responsible for Finance, must develop to index the LEAP grant payment to inflation (Act 1148, s. 65): a mandate to issue guidelines, not a formula.",
  "source": "Social Protection Act, 2025 (Act 1148), s. 65",
  "terme": "indexation of the LEAP grant"
 },
 "leap-management-unit": {
  "definition": "The unit established by Act 1148 under the Social Protection Directorate of the Ministry to manage cash transfer programmes: targeting, enrolment, payment, grievances, monitoring and evaluation.",
  "source": "Social Protection Act, 2025 (Act 1148), ss. 14-16",
  "terme": "Livelihood Empowerment Against Poverty Management Unit"
 },
 "payment-cycle": {
  "definition": "The two-month period for which the LEAP grant is paid; the Ministry numbers the cycles since the first payment of 2008 (the 96th was paid from 30 June 2025).",
  "source": "MoGCSP commences 96th cycle of LEAP cash grant disbursement",
  "terme": "payment cycle"
 },
 "proxy-means-test": {
  "acronyme": "PMT",
  "definition": "A score that ranks households by welfare from observed characteristics instead of measured income, used by the registry to identify extremely poor households.",
  "source": "About GNHR (statutory basis: Social Protection Act, 2025, ss. 10-13)",
  "terme": "proxy means test"
 },
 "re-assessment": {
  "definition": "The review by the LEAP Management Unit of \"the eligibility status of beneficiaries of each cash transfer programme based on the programme design\" (Act 1148, s. 16).",
  "source": "Social Protection Act, 2025 (Act 1148), s. 16",
  "terme": "re-assessment of eligibility"
 },
 "social-cash-grant": {
  "definition": "A \"regular non-contributory payment of money provided by Government or a non-governmental organisation to an eligible individual or a household\" to reduce chronic or extreme poverty, address social risk and reduce economic vulnerability (Act 1148, s. 67).",
  "source": "Social Protection Act, 2025 (Act 1148), s. 67",
  "terme": "social cash grant"
 },
 "social-protection-fund": {
  "definition": "The fund established by Act 1148, whose resources are applied first to the implementation of the LEAP programme (s. 34(2)(a)).",
  "source": "Social Protection Act, 2025 (Act 1148), ss. 33-34",
  "terme": "Social Protection Fund"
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
