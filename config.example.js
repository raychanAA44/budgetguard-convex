// Deploy-time runtime config template. Copy to config.js and fill in the
// real values. Both values are public client identifiers by design (the
// Convex deployment URL and the browser Sentry DSN ship in every
// visitor's page), so config.js MAY be committed when GitHub Pages is
// the host — Pages only serves committed files, and a gitignored
// config.js silently disables Sentry on the live page. Never put any
// secret key (Convex deploy key, Sentry auth token) in this file.
//   cp config.example.js config.js   # then edit config.js
// Alternatively inject before the module loads:
//   window.BUDGETGUARD = { convexUrl: "https://<deployment>.convex.cloud",
//                          sentryDsn: "https://<dsn>" }
export default {
  convexUrl: "",
  sentryDsn: "",
};
