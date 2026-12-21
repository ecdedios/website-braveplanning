export const SITE_NAME = "Brave X";
export const TAGLINE = "A real party for a real life.";
export const DESCRIPTION =
  "Coming soon to San Antonio: a bold, human way to plan a celebration of life. Be the first to plan a real celebration of life.";
// Read at build time. Set SITE_URL in the build environment.
export const SITE_URL = (process.env.SITE_URL || "https://braveplanning.com").replace(/\/$/, "");
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "";
