// The country a browser's time zone points to, for the lead form's first guess (2 Dec 2026).
// Client-side only: the site is a static export. Unknown or unlisted zone -> null, and the form
// keeps India, as before. A guess, never a rule: the person can change it in the picker.
const ZONE_COUNTRY: Record<string, string> = {
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN",
  "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA", "Asia/Kuwait": "KW", "Asia/Bahrain": "BH",
  "Asia/Muscat": "OM", "Asia/Baghdad": "IQ", "Asia/Amman": "JO", "Asia/Beirut": "LB", "Asia/Jerusalem": "IL",
  "Asia/Tehran": "IR", "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY", "Asia/Jakarta": "ID",
  "Asia/Bangkok": "TH", "Asia/Ho_Chi_Minh": "VN", "Asia/Saigon": "VN", "Asia/Manila": "PH", "Asia/Hong_Kong": "HK",
  "Asia/Shanghai": "CN", "Asia/Taipei": "TW", "Asia/Seoul": "KR", "Asia/Tokyo": "JP",
  "Asia/Dhaka": "BD", "Asia/Colombo": "LK", "Asia/Kathmandu": "NP", "Asia/Katmandu": "NP", "Asia/Karachi": "PK",
  "Asia/Thimphu": "BT", "Asia/Yangon": "MM", "Asia/Rangoon": "MM", "Asia/Phnom_Penh": "KH", "Asia/Tashkent": "UZ",
  "Asia/Almaty": "KZ", "Asia/Baku": "AZ", "Asia/Tbilisi": "GE", "Asia/Yerevan": "AM", "Asia/Kabul": "AF",
  "Europe/London": "GB", "Europe/Dublin": "IE", "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Madrid": "ES",
  "Europe/Rome": "IT", "Europe/Amsterdam": "NL", "Europe/Brussels": "BE", "Europe/Zurich": "CH", "Europe/Vienna": "AT",
  "Europe/Stockholm": "SE", "Europe/Oslo": "NO", "Europe/Copenhagen": "DK", "Europe/Helsinki": "FI", "Europe/Warsaw": "PL",
  "Europe/Prague": "CZ", "Europe/Lisbon": "PT", "Europe/Athens": "GR", "Europe/Istanbul": "TR", "Europe/Bucharest": "RO",
  "Europe/Budapest": "HU", "Europe/Kyiv": "UA", "Europe/Kiev": "UA", "Europe/Moscow": "RU",
  "Africa/Cairo": "EG", "Africa/Lagos": "NG", "Africa/Nairobi": "KE", "Africa/Johannesburg": "ZA", "Africa/Accra": "GH",
  "Africa/Casablanca": "MA", "Africa/Algiers": "DZ", "Africa/Tunis": "TN", "Africa/Addis_Ababa": "ET",
  "Africa/Dar_es_Salaam": "TZ", "Africa/Kampala": "UG", "Africa/Lusaka": "ZM", "Africa/Harare": "ZW",
  "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Brisbane": "AU", "Australia/Perth": "AU",
  "Australia/Adelaide": "AU", "Australia/Darwin": "AU", "Australia/Hobart": "AU", "Australia/Canberra": "AU",
  "Pacific/Auckland": "NZ", "Pacific/Fiji": "FJ",
  "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US", "America/Los_Angeles": "US",
  "America/Phoenix": "US", "America/Anchorage": "US", "America/Detroit": "US", "Pacific/Honolulu": "US",
  "America/Toronto": "CA", "America/Vancouver": "CA", "America/Edmonton": "CA", "America/Winnipeg": "CA", "America/Halifax": "CA",
  "America/Mexico_City": "MX", "America/Sao_Paulo": "BR", "America/Argentina/Buenos_Aires": "AR", "America/Buenos_Aires": "AR",
  "America/Bogota": "CO", "America/Lima": "PE", "America/Santiago": "CL", "America/Caracas": "VE",
  "America/Panama": "PA", "America/Jamaica": "JM", "America/Port_of_Spain": "TT",
};

/** ISO country code for an IANA zone, or null when it is not one we know. */
export function countryForZone(zone: string | undefined | null): string | null {
  return (zone && ZONE_COUNTRY[zone]) || null;
}

/** The visitor's likely country from the browser's time zone, or null. Safe where Intl is missing. */
export function guessCountry(): string | null {
  try {
    return countryForZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return null;
  }
}
