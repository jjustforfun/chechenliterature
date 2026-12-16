/** @typedef {'ce' | 'ru' | 'en' | 'fr'} Language */
/** @typedef {'poem' | 'song' | 'prose'} WorkType */
/** @typedef {{ url: string, label?: string }} ExternalLink */
/** @typedef {Partial<Record<Language, string | null>>} TranslatedText */
/** @typedef {{ id: string, type: WorkType, author: string, title: TranslatedText, tags: string[], text_preview: TranslatedText, date_added?: string | null }} WorkSummary */
/** @typedef {WorkSummary & { text: TranslatedText, external_links?: ExternalLink[], source?: string }} Work */
/** @typedef {WorkSummary & { available_languages: Language[] }} CatalogWork */
/** @typedef {{ type: WorkType | 'all', tags: string[] }} SearchFilters */

/** @type {readonly Language[]} */
export const LANGUAGES = Object.freeze(['ce', 'ru', 'en', 'fr']);
export const DEFAULT_LANGUAGE = 'ce';
export const WORK_FILES = Object.freeze({
  poem: 'poems.json',
  song: 'songs.json',
  prose: 'prose.json',
});
export const WORK_TYPES = Object.freeze(Object.keys(WORK_FILES));
