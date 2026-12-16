import { normalizeSiteUrl } from '../src/utils/siteUrl.js';

export function resolveSiteUrl() {
  const option = '--site-url=';
  const arg = process.argv.find((value) => value.startsWith(option));
  return normalizeSiteUrl(arg ? arg.slice(option.length) : process.env.VITE_SITE_URL);
}
