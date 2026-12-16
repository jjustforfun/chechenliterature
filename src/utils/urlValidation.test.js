import { describe, it, expect } from 'vitest';
import { isSafeAuthorSegment, isSafeHttpUrl, isValidWorkId } from './urlValidation.js';

describe('isSafeHttpUrl', () => {
  it('accepts http and https URLs', () => {
    expect(isSafeHttpUrl('https://orga.narod.ru/folklor/c521.htm')).toBe(true);
    expect(isSafeHttpUrl('  http://example.org/poem  ')).toBe(true);
  });

  it('rejects dangerous schemes, plain text, and empty values', () => {
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeHttpUrl('Нохчийн фольклор (1991)')).toBe(false);
    expect(isSafeHttpUrl('/relative/path')).toBe(false);
    expect(isSafeHttpUrl('')).toBe(false);
    expect(isSafeHttpUrl(null)).toBe(false);
  });
});

describe('isValidWorkId', () => {
  it('accepts lowercase slug IDs', () => {
    expect(isValidWorkId('nana')).toBe(true);
    expect(isValidWorkId('folk-soviet-era-30-talin')).toBe(true);
  });

  it('rejects path traversal, slashes, spaces, and uppercase', () => {
    expect(isValidWorkId('../secret')).toBe(false);
    expect(isValidWorkId('a/b')).toBe(false);
    expect(isValidWorkId('Bad_Id')).toBe(false);
    expect(isValidWorkId('')).toBe(false);
  });
});

describe('isSafeAuthorSegment', () => {
  it('accepts Cyrillic and Latin author names', () => {
    expect(isSafeAuthorSegment('Абузар Айдамиров')).toBe(true);
    expect(isSafeAuthorSegment('Anonyme tchétchène')).toBe(true);
  });

  it('rejects slashes and dot-segments', () => {
    expect(isSafeAuthorSegment('../etc')).toBe(false);
    expect(isSafeAuthorSegment('foo/bar')).toBe(false);
    expect(isSafeAuthorSegment('..')).toBe(false);
    expect(isSafeAuthorSegment('')).toBe(false);
  });
});
