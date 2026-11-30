// The site is public only while job hunting. Build with SITE_PUBLISHED=1 to render the real pages;
// otherwise every route shows the placeholder.
export const PUBLISHED = process.env.SITE_PUBLISHED === '1';
