// Where AskACOT sends visitors: the app reads ?q= on /property-intelligence.
// Set NEXT_PUBLIC_APP_URL to the live domain at build time.
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://stage.askacot.ai";

// /signup returned 404 on staging; the sign-in page sends new users to /platform.
// Confirm the final production sign-up URL with ACOT.
export const SIGNUP_URL = `${APP_URL}/platform`;
export const TERMS_URL = `${APP_URL}/terms`;
export const PRIVACY_URL = `${APP_URL}/privacy`;

// Each role has its own sign-up page in the app; /platform above asks the visitor to pick one.
export const INVESTOR_SIGNUP_URL = `${APP_URL}/signup/investor`;
export const BROKER_SIGNUP_URL = `${APP_URL}/signup/agent`;
export const AGENCY_SIGNUP_URL = `${APP_URL}/signup/agency`;

/** Opens AskACOT with this question already asked. */
export const askUrl = (q: string) => `${APP_URL}/property-intelligence?q=${encodeURIComponent(q)}`;
