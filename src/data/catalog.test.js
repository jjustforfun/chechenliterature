import { describe, it, expect } from 'vitest';
import { catalogWorks, loadFullWorks } from './catalog.js';

describe('catalogWorks (lightweight, index-only)', () => {
  it('exposes all indexed works with derived author names', () => {
    expect(catalogWorks.length).toBeGreaterThan(0);
    const nana = catalogWorks.find((w) => w.id === 'nana');
    expect(nana.author_en).toBe('Shaikhi Arsanukayev');
    expect(nana.available_languages).toContain('ce');
    expect(nana.date_added).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('loadFullWorks (lazy full texts)', () => {
  it('loads every full record and indexes by id', async () => {
    const { fullWorks, fullWorksById } = await loadFullWorks();
    expect(fullWorks.length).toBe(catalogWorks.length);
    expect(fullWorksById.get('nana').text.ce).toMatch(/Нана/);
  });
  it('returns the cached instance on subsequent calls', async () => {
    const first = await loadFullWorks();
    expect(await loadFullWorks()).toBe(first);
  });
});
