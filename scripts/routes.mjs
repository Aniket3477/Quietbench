/**
 * Single source of truth for all site routes.
 *
 * Used by:
 *   - scripts/prerender.mjs      (pre-rendering)
 *   - scripts/generate-sitemap.mjs (sitemap generation)
 *   - scripts/submit-indexnow.mjs  (search-engine submission)
 *
 * When you add a new page, add it here and everything else stays in sync.
 */

export const SITE_URL = 'https://quietbench.dev';

/**
 * Every route on the site, with its sitemap priority.
 *
 * Priority guide:
 *   1.0 — homepage
 *   0.8 — tool landing pages
 *   0.7 — long-tail support / guide pages under tools
 *   0.5 — informational / legal pages (about, contact, privacy, terms)
 */
export const ROUTES = [
  { path: '/',                                        priority: 1.0 },
  { path: '/json-formatter',                          priority: 0.8 },
  { path: '/json-formatter/common-errors',            priority: 0.7 },
  { path: '/json-formatter/json-object-must-be-str',  priority: 0.7 },
  { path: '/json-formatter/trailing-comma-not-allowed', priority: 0.7 },
  { path: '/regex-tester',                            priority: 0.8 },
  { path: '/regex-tester/cheat-sheet',                priority: 0.7 },
  { path: '/regex-tester/invalid-regular-expression', priority: 0.7 },
  { path: '/cron-builder',                            priority: 0.8 },
  { path: '/cron-builder/syntax-explained',           priority: 0.7 },
  { path: '/cron-builder/every-5-minutes',            priority: 0.7 },
  { path: '/cron-builder/cron-job-not-running',       priority: 0.7 },
  { path: '/contrast-checker',                        priority: 0.8 },
  { path: '/contrast-checker/aa-vs-aaa',              priority: 0.7 },
  { path: '/contrast-checker/wcag-contrast-ratio-formula', priority: 0.7 },
  { path: '/contrast-checker/failed-contrast-fix',    priority: 0.7 },
  { path: '/api-tester',                              priority: 0.8 },
  { path: '/api-tester/what-is-cors',                 priority: 0.7 },
  { path: '/env-to-yaml',                             priority: 0.8 },
  { path: '/env-to-yaml/secret-vs-configmap',         priority: 0.7 },
  { path: '/env-to-yaml/docker-compose-env-file-vs-environment', priority: 0.7 },
  { path: '/guides',                                  priority: 0.8 },
  { path: '/about',                                   priority: 0.5 },
  { path: '/contact',                                 priority: 0.5 },
  { path: '/privacy-policy',                          priority: 0.5 },
  { path: '/terms',                                   priority: 0.5 },
];

/** Just the path strings, for scripts that only need the list. */
export const ROUTE_PATHS = ROUTES.map(r => r.path);
