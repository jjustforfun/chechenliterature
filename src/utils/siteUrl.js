import packageInfo from '../../package.json' with { type: 'json' };

export const PUBLIC_SITE_URL = packageInfo.homepage.replace(/\/$/, '');

export function normalizeSiteUrl(value = PUBLIC_SITE_URL) {
  const url = new URL(value);
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('Le domaine du site doit être une origine HTTP ou HTTPS.');
  }
  return url.origin;
}
