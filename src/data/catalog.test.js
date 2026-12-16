import { describe, it, expect } from 'vitest';
import { catalogWorks, loadWork } from './catalog.js';

describe('catalogWorks (lightweight, index-only)', () => {
  it('exposes all indexed works with derived author names', () => {
    expect(catalogWorks.length).toBeGreaterThan(0);
    const nana = catalogWorks.find((w) => w.id === 'nana');
    expect(nana.author_en).toBe('Shaikhi Arsanukayev');
    expect(nana.available_languages).toContain('ce');
    expect(nana.date_added).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('loadWork', () => {
  it('charges le texte du genre attendu et réutilise le résultat', async () => {
    const [first, second] = await Promise.all([loadWork('poem', 'nana'), loadWork('poem', 'nana')]);
    expect(first.text.ce).toMatch(/Нана/);
    expect(second).toBe(first);
  });

  it('ignore les mauvais genres et les identifiants absents', async () => {
    expect(await loadWork('song', 'nana')).toBeNull();
    expect(await loadWork('poem', 'inexistant')).toBeNull();
  });
});
