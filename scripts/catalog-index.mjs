import { LANGUAGES as LANGS } from '../src/catalogConfig.js';
import { isDeepStrictEqual } from 'node:util';

const isPresentText = (v) => typeof v === 'string' && v.trim().length > 0;

function makePreview(text) {
  if (!isPresentText(text)) return '';
  const firstLine =
    text
      .split('\n')
      .find((line) => line.trim())
      ?.trim() || '';
  return firstLine.length > 160 ? `${firstLine.slice(0, 157)}…` : firstLine;
}

export function toIndexEntry(full) {
  const availableLanguages = LANGS.filter((lang) => isPresentText(full.text?.[lang]));
  const textPreview = { ...(full.text_preview || {}) };
  // Garantit un aperçu pour chaque langue disponible (même logique que
  // l'ancien backfill runtime de catalog.js, désormais figée à la génération).
  for (const lang of availableLanguages) {
    if (!isPresentText(textPreview[lang])) {
      textPreview[lang] = makePreview(full.text?.[lang]);
    }
  }
  return {
    id: full.id,
    type: full.type,
    title: full.title,
    author: full.author,
    tags: full.tags || [],
    text_preview: textPreview,
    available_languages: availableLanguages,
    date_added: full.date_added || null,
  };
}

export function indexDifferences(fullWorks, index) {
  const fullById = new Map(fullWorks.map((work) => [work.id, work]));
  const seen = new Set();
  const errors = [];
  for (const entry of index) {
    if (!entry?.id) {
      errors.push('index.json: fiche sans identifiant');
      continue;
    }
    const { id } = entry;
    if (seen.has(id)) errors.push(`index.json: ${id} en double`);
    seen.add(id);
    const work = fullById.get(id);
    if (!work) {
      errors.push(`index.json: ${id} orphelin`);
      continue;
    }
    const expected = toIndexEntry(work);
    for (const field of new Set([...Object.keys(expected), ...Object.keys(entry)])) {
      if (!isDeepStrictEqual(entry[field], expected[field])) {
        errors.push(`index.json: ${id} · ${field} divergent`);
      }
    }
  }
  for (const id of fullById.keys()) {
    if (!seen.has(id)) errors.push(`index.json: ${id} manquant`);
  }
  return errors;
}

export function isCalendarDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
