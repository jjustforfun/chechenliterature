import { describe, expect, it } from 'vitest';
import { indexDifferences, isCalendarDate, toIndexEntry } from './catalog-index.mjs';

const work = {
  id: 'bezam',
  type: 'poem',
  title: { fr: 'Titre' },
  text: { fr: 'Premier vers\nDeuxième vers' },
  text_preview: {},
  author: 'Auteur',
  tags: ['tag'],
  date_added: '2024-02-29',
};

describe('index fidèle aux sources', () => {
  const entry = toIndexEntry(work);

  it.each([
    ['title', { fr: 'Version relue' }],
    ['author', 'Autre auteur'],
    ['text_preview', { fr: 'Autre aperçu' }],
    ['tags', []],
    ['available_languages', ['ru']],
    ['date_added', null],
  ])('signale un champ %s divergent', (field, value) => {
    expect(indexDifferences([work], [{ ...entry, [field]: value }])).toEqual([
      `index.json: bezam · ${field} divergent`,
    ]);
  });

  it('signale orphelins, doublons et nouvelles œuvres', () => {
    expect(
      indexDifferences([work, { ...work, id: 'nouveau' }], [entry, entry, { id: 'ancien' }])
    ).toEqual([
      'index.json: bezam en double',
      'index.json: ancien orphelin',
      'index.json: nouveau manquant',
    ]);
  });

  it('génère un aperçu stable et contrôle la date calendaire', () => {
    expect(entry.text_preview.fr).toBe('Premier vers');
    expect(indexDifferences([work], [entry])).toEqual([]);
    expect(isCalendarDate(work.date_added)).toBe(true);
    expect(isCalendarDate('2025-02-29')).toBe(false);
  });
});
