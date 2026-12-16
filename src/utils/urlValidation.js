const SAFE_URL_PROTOCOLS = new Set(['http:', 'https:']);
const WORK_ID_RE = /^[a-z0-9-]+$/;

/**
 * Returns true only for syntactically valid http:// or https:// URLs.
 * Rejects javascript:, data:, relative strings, and whitespace-only values.
 */
export function isSafeHttpUrl(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return SAFE_URL_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Returns true for safe slug-style work IDs (lowercase ASCII, digits, hyphens).
 */
export function isValidWorkId(id) {
  return typeof id === 'string' && WORK_ID_RE.test(id);
}

/**
 * Returns true when an author string is safe to use as a single URL/path segment.
 */
export function isSafeAuthorSegment(author) {
  if (typeof author !== 'string') return false;
  const trimmed = author.trim();
  if (!trimmed || trimmed === '.' || trimmed === '..') return false;
  return !trimmed.includes('/') && !trimmed.includes('\\');
}
