import { describe, it, expect } from 'vitest';
import indexData from './index.json';
import poemsData from './poems.json';
import songsData from './songs.json';
import proseData from './prose.json';
import ceLocale from '../locales/ce.json';
import ruLocale from '../locales/ru.json';
import enLocale from '../locales/en.json';
import frLocale from '../locales/fr.json';
import { hasReviewedAuthorName, isNamedAuthor } from '../utils/authorName.js';
import { isSafeAuthorSegment, isSafeHttpUrl, isValidWorkId } from '../utils/urlValidation.js';

// Miroir allégé de scripts/validate-data.mjs : protège la règle P0
// "index.json est généré depuis le full, jamais édité à la main".
describe('data integrity (P0 guardrail)', () => {
  const full = [...poemsData, ...songsData, ...proseData];
  const fullIds = new Set(full.map((w) => w.id));
  const indexIds = new Set(indexData.map((w) => w.id));

  it('every index entry has a full record (no orphans)', () => {
    const orphans = indexData.filter((w) => !fullIds.has(w.id)).map((w) => w.id);
    expect(orphans).toEqual([]);
  });

  it('every full record is in the index (no missing)', () => {
    const missing = full.filter((w) => !indexIds.has(w.id)).map((w) => w.id);
    expect(missing).toEqual([]);
  });

  it('ids are unique, slug-safe, and authors are path-safe', () => {
    expect(fullIds.size).toBe(full.length);
    expect(indexIds.size).toBe(indexData.length);
    const badIds = full.filter((w) => !isValidWorkId(w.id)).map((w) => w.id);
    const badAuthors = full.filter((w) => !isSafeAuthorSegment(w.author)).map((w) => w.id);
    expect(badIds).toEqual([]);
    expect(badAuthors).toEqual([]);
  });

  it('every full record has text in at least one language', () => {
    const empty = full
      .filter((w) => !['ce', 'ru', 'en', 'fr'].some((l) => w.text?.[l]?.trim()))
      .map((w) => w.id);
    expect(empty).toEqual([]);
  });

  it('external_links entries are objects with safe http(s) url', () => {
    const bad = [];
    for (const w of full) {
      for (const l of w.external_links || []) {
        if (typeof l === 'string' || !isSafeHttpUrl(l?.url)) bad.push(w.id);
      }
    }
    expect(bad).toEqual([]);
  });

  it('every index entry keeps date_added synchronized with its full record', () => {
    const fullById = new Map(full.map((w) => [w.id, w]));
    const outOfSync = indexData
      .filter((w) => (w.date_added || null) !== (fullById.get(w.id)?.date_added || null))
      .map((w) => w.id);
    expect(outOfSync).toEqual([]);
  });

  it('every named author in the catalog has a reviewed EN/FR transcription', () => {
    const authors = [...new Set(indexData.map((w) => w.author).filter(isNamedAuthor))];
    const missing = authors.filter((author) => !hasReviewedAuthorName(author));
    expect(missing).toEqual([]);
  });

  it('all UI locale files share the exact same key set', () => {
    const baseKeys = Object.keys(ceLocale).sort();
    for (const locale of [ruLocale, enLocale, frLocale]) {
      expect(Object.keys(locale).sort()).toEqual(baseKeys);
    }
  });
});
