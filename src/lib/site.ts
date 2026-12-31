// Where AskACOT sends visitors: the app reads ?q= on /property-intelligence.
// Set NEXT_PUBLIC_APP_URL to the live domain at build time.
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://stage.askacot.ai";

// /signup returned 404 on staging; the sign-in page sends new users to /platform.
// Confirm the final production sign-up URL with ACOT.
export const SIGNUP_URL = `${APP_URL}/platform`;
export const TERMS_URL = `${APP_URL}/terms`;
export const PRIVACY_URL = `${APP_URL}/privacy`;
