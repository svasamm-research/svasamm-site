// Where government paddy is bought and milled as CMR (Mithun, 26 Dec 2026: "include that we have it covered for all the
// states, put state names specifically"). The list is every state with rice procured in KMS 2025-26 in the Food Ministry's
// Foodgrain Bulletin, May 2026 (dfpd.gov.in, "Procurement of Rice, Wheat and Coarse grain"). Check it each season.
// ⛔ WHAT IS TRUE (svasamm-platform develop, 26 Dec 2026, modules/millingo/gate): the CMR cycle runs for a mill in any state,
// because a state's figures are a SEASON'S SETTINGS (dates, out-turn, gunny, rates, late charge, fortified rice). West Bengal
// and Uttar Pradesh start filled in; every other state's are entered at onboarding from its own order. So "covered in all
// 20" is right and "every state's rules are built in" is not: say CMR_HOW wherever the list is given.
export const CMR_STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];
export const CMR_UTS = ["Jammu and Kashmir", "Chandigarh"];
export const CMR_NAMES = `${CMR_STATES.slice(0, -1).join(", ")} and ${CMR_STATES[CMR_STATES.length - 1]}`;
export const CMR_COVER = `Millingo covers CMR in all ${CMR_STATES.length} states where the government buys paddy: ${CMR_NAMES}. It also covers ${CMR_UTS.join(" and ")}.`;
export const CMR_HOW = "West Bengal's and Uttar Pradesh's figures come filled in. For any other state we enter yours with you, from your state's own order, before your season starts: dates, out-turn, gunny, rates and late charges.";
