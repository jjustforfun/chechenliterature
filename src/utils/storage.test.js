import { describe, it, expect } from 'vitest';
import { readStorage, writeStorage } from './storage.js';

describe('storage helpers', () => {
  it('do not throw when localStorage is unavailable', () => {
    expect(() => readStorage('theme')).not.toThrow();
    expect(readStorage('theme')).toBeNull();
    expect(() => writeStorage('theme', 'dark')).not.toThrow();
  });
});
