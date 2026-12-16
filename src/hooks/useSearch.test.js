import { describe, it, expect } from 'vitest';
import { parseSearchState } from './useSearch.js';

describe('parseSearchState', () => {
  it('falls back to defaultContentLanguage and default filters/sort when params are empty', () => {
    const state = parseSearchState(new URLSearchParams(), 'all');
    expect(state).toEqual({
      debouncedQuery: '',
      filters: { type: 'all', tags: [] },
      sortBy: 'date',
      contentLanguage: 'all',
    });
  });

  it('parses valid query, type, tags (including legacy comma list), sort, and lang', () => {
    const params = new URLSearchParams(
      'q=нана&type=poem&tag=мать&tags=мир,мать&sort=author&lang=ru'
    );
    const state = parseSearchState(params, 'ce');
    expect(state).toEqual({
      debouncedQuery: 'нана',
      filters: { type: 'poem', tags: ['мать', 'мир'] },
      sortBy: 'author',
      contentLanguage: 'ru',
    });
  });

  it('ignores invalid type, sort, and lang values', () => {
    const params = new URLSearchParams('type=invalid&sort=bogus&lang=de');
    const state = parseSearchState(params, 'ce');
    expect(state).toEqual({
      debouncedQuery: '',
      filters: { type: 'all', tags: [] },
      sortBy: 'date',
      contentLanguage: 'ce',
    });
  });
});
