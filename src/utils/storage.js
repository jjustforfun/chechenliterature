/**
 * Safe localStorage accessors that degrade gracefully when storage is blocked
 * (e.g. strict privacy modes, sandboxed iframes, or non-DOM environments).
 */
export function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage quota or security restrictions
  }
}
