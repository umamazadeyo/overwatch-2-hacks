/**
 * Canonical production origin for Node build scripts (no TypeScript imports).
 * Keep in sync with src/config/site.ts (SITE_DOMAIN, SITE_URL).
 */
export const SITE_DOMAIN = 'overwatch2hacks.com';
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const PRODUCTION_ORIGIN = SITE_URL;