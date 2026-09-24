// Single source of truth for site-wide URLs and identity.
// Update the TODO values before going live.

export const SITE_URL = "https://parkvahan.com"
export const SITE_NAME = "ParkVahan"
export const COMPANY_NAME = "AmbuGrid System"
export const AMBUGRID_URL = "https://www.ambugridsystem.com/"
export const CONTACT_EMAIL = "support@parkvahan.com"


// Spelling variants people actually type. Google currently spell-corrects
// "parkvahan" to the far larger "parivahan" (the government transport portal),
// so every variant below is published as schema.org alternateName to teach
// Google that ParkVahan is a distinct entity, not a typo.
export const BRAND_ALIASES = [
  "Park Vahan",
  "Parkvahan",
  "park vahan",
  "Park Vaahan",
  "ParkVaahan",
  "Park Vahaan",
  "ParkVahan App",
  "Park Vahan App",
  "ParkVahan Smart Parking",
] as const

// Search-engine verification tokens. Set these in the host environment
// (Cloud Run env vars) — an unset value emits no tag at all, which is far
// better than shipping a placeholder string as a real verification token.
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? ""
export const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? ""

// TODO: replace with the real Play Store listing URL once the app is published.
// While this stays at the generic store URL, `hasPlayStoreListing` is false and
// we deliberately omit installUrl/downloadUrl from JSON-LD rather than point
// structured data at a page that is not the app.
export const PLAY_STORE_URL = "https://play.google.com/store/apps"
export const hasPlayStoreListing = PLAY_STORE_URL.includes("/details?id=")

// TODO: set your WhatsApp business number (e.g. "https://wa.me/919999999999")
// to show a WhatsApp contact option. Leave empty to hide it.
export const WHATSAPP_URL = ""

// TODO: replace with your real social profile URLs
export const SOCIAL_URLS = {
  x: "https://x.com/parkvahan_",
  linkedin: "https://www.linkedin.com/company/parkvahanofficial",
  youtube: "https://www.youtube.com/@parkvahan",
  instagram: "https://www.instagram.com/parkvahan",
  facebook: "https://www.facebook.com/parkvahan",
} as const

// Developer credit
export const DEVELOPER_NAME = "AmbuGrid System"
export const DEVELOPER_GITHUB_URL = "https://github.com/ambugridsystem-admin"
export const DEVELOPER_GITHUB_HANDLE = "@ambugridsystem-admin"

