// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "communications-service-tax": {
  "definition": "A tax imposed by section 1 of the Communications Service Tax Act, 2008 (Act 754), as substituted by Act 864 of 2013, and levied on charges payable by a user of an electronic communications service, other than private electronic communications services; recharges count as charges for usage. The memorandum to Act 864 says the tax was intended as an excise tax.",
  "source": "Communications Service Tax (Amendment) Act, 2013 (Act 864), s. 1 (substituting s. 1(1) of Act 754); explanatory memorandum",
  "terme": "Communications Service Tax"
 },
 "energy-fund-levy": {
  "definition": "A levy in the Schedule to the Energy Sector Levies Act, 2025, of GHp 1 per litre on petrol, diesel, fuel oil and naphtha, and on marine gas oil since Act 1145, and of GHp 1 per kilogramme on kerosene, to support the activities of the Energy Commission.",
  "source": "Energy Sector Levies Act, 2025 (Act 1135), Schedule, row 3",
  "terme": "Energy Fund Levy"
 },
 "energy-sector-levies": {
  "definition": "The levies imposed by section 1 of the Energy Sector Levies Act, 2025 (Act 1135) at the rates and for the purposes set out in its Schedule, which the Act consolidates; it repeals the Energy Sector Levies Acts of 2015, 2017, 2019 and 2021 (Acts 899, 946, 997 and 1064). The Schedule lists five levies, collected by the Ghana Revenue Authority or by electricity suppliers.",
  "source": "Energy Sector Levies Act, 2025 (Act 1135), ss. 1, 2, 7; Schedule",
  "terme": "Energy sector levies"
 },
 "energy-sector-shortfall-and-debt-repayment-levy": {
  "definition": "A levy in the Schedule to the Energy Sector Levies Act, 2025, charged per litre on petrol, diesel, naphtha, fuel oil and marine gas oil and per kilogramme on liquefied petroleum gas, for the payment of energy sector shortfalls and energy sector legacy debts; its proceeds go to the Energy Sector Support Account. Acts 1141 and 1145 of 2025 raised its rates.",
  "source": "Energy Sector Levies Act, 2025 (Act 1135), ss. 1, 3; Schedule, row 1",
  "terme": "Energy Sector Shortfall and Debt Repayment Levy"
 },
 "entered-for-home-use": {
  "definition": "For imported excisable goods, their entry for home use under the customs law (PNDCL 330), or an import considered under either Act to have been so entered; for goods manufactured in Ghana, their first removal, other than a removal of those goods from a warehouse.",
  "source": "Excise Duty Act, 2014 (Act 878), consolidated text as amended by the Excise Duty (Amendment) (No. 2) Act, 2015 (Act 903), s. 37 (“entered for home use”)",
  "terme": "Entered for home use"
 },
 "ex-factory-price": {
  "definition": "The sum of all costs to manufacture the goods and all profits that the manufacturer takes or is expected to take if the goods are sold in comparable circumstances between unrelated parties in the open market, as the Commissioner-General considers appropriate. The value of locally manufactured goods for excise duty is at least that price.",
  "source": "Excise Duty Act, 2014 (Act 878), consolidated text as amended by the Excise Duty (Amendment) (No. 2) Act, 2015 (Act 903), ss. 5(3), 37 (“ex factory price”)",
  "terme": "Ex-factory price"
 },
 "excisable-goods": {
  "definition": "The goods specified in the First Schedule to the Excise Duty Act, 2014 (Act 878), which Act 1108 of 2023 substituted.",
  "source": "Excise Duty Act, 2014 (Act 878), consolidated text as amended by the Excise Duty (Amendment) (No. 2) Act, 2015 (Act 903), s. 37 (“excisable goods”)",
  "terme": "Excisable goods"
 },
 "excise-duty": {
  "definition": "The duty imposed by the Excise Duty Act, 2014 (Act 878) on the goods specified in the First Schedule, whether manufactured in Ghana or imported, at the rates specified there, together with any amount required to be brought to account as excise duty or otherwise considered to be excise duty under the Act.",
  "source": "Excise Duty Act, 2014 (Act 878), consolidated text as amended by the Excise Duty (Amendment) (No. 2) Act, 2015 (Act 903), ss. 1, 37 (“excise duty”)",
  "terme": "Excise duty"
 },
 "excise-warehouse": {
  "definition": "A place approved by the Commissioner-General for the deposit, keeping, manufacture or securing of excisable goods.",
  "source": "Excise Duty Act, 2014 (Act 878), consolidated text as amended by the Excise Duty (Amendment) (No. 2) Act, 2015 (Act 903), s. 37 (“warehouse”)",
  "terme": "Warehouse"
 },
 "local-raw-material-content": {
  "definition": "The heading under which the First Schedule sets the duty rate on malt drink, and on beer and stout other than indigenous beer, in three tiers: less than 50 per cent, 50 to 70 per cent and above 70 per cent of local raw material.",
  "source": "Excise Duty (Amendment) (No. 2) Act, 2023 (Act 1108), First Schedule as substituted, malt drink and beer, stout other than indigenous beer",
  "terme": "Percentage use of local raw material"
 },
 "plastic-waste-recycling-fund": {
  "definition": "The fund into which, under note 2 to the First Schedule of Act 878 as enacted in 2014, not less than fifty percent of the revenue from the duty on plastics (Tariff No. 7) was to be paid. The First Schedule substituted by Act 1108 (2023) contains no such note.",
  "source": "Excise Duty Act, 2014 (Act 878), consolidated text as amended by the Excise Duty (Amendment) (No. 2) Act, 2015 (Act 903), First Schedule, note 2 (text of 2014)",
  "terme": "Plastic Waste Recycling Fund"
 },
 "public-lighting-levy": {
  "definition": "A levy in the Schedule to the Energy Sector Levies Act, 2025, of three per cent per kWh of electricity charged on all categories of consumers, collected by the electricity suppliers, to support the cost of traffic lights, street lights, public lights and highways.",
  "source": "Energy Sector Levies Act, 2025 (Act 1135), Schedule, row 4",
  "terme": "Public Lighting Levy"
 },
 "road-fund-levy": {
  "definition": "A levy in the Schedule to the Energy Sector Levies Act, 2025, of GHp 48 per litre on petrol, diesel and naphtha, and on marine gas oil since Act 1145, to support the maintenance of roads.",
  "source": "Energy Sector Levies Act, 2025 (Act 1135), Schedule, row 2",
  "terme": "Road Fund Levy"
 },
 "specific-duty": {
  "definition": "A fixed amount of duty per unit of measurement other than value, as opposed to a percentage of value: the First Schedule as substituted by Act 1108 adds one to the percentage duty, 28 pesewas per stick on cigarettes and cigars and 50 pesewas per millilitre on electronic cigarette liquids. Under s. 5(1) of Act 878, a retail container marked, labelled or commonly sold as holding a number of units is taken to hold that number.",
  "source": "Excise Duty (Amendment) (No. 2) Act, 2023 (Act 1108), First Schedule as substituted, cigarettes, cigars and electronic cigarette liquids",
  "terme": "Specific duty"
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
