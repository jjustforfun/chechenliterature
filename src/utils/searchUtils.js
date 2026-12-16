import { getTranslatedField } from './getTranslatedField';
import Fuse from 'fuse.js';
import {
  CONTENT_LANGUAGES,
  getPreferredContentLanguage,
  hasContentInLanguage,
} from './contentLanguage';
import { getAuthorName } from './authorName';

/**
 * Fuse.js configuration for searching literary works.
 * Searches across titles (all languages), author names, tags, and text previews.
 * Weights prioritize title and author matches over text content.
 */
export const FUSE_OPTIONS = {
  keys: [
    ...CONTENT_LANGUAGES.map((language) => ({ name: `title.${language}`, weight: 2 })),
    { name: 'author', weight: 1.5 },
    { name: 'author_en', weight: 1.5 },
    { name: 'author_fr', weight: 1.5 },
    { name: 'tags', weight: 1.0 },
    ...CONTENT_LANGUAGES.map((language) => ({ name: `text_preview.${language}`, weight: 0.5 })),
  ],
  threshold: 0.4, // Allows fuzzy matching with typos
  includeScore: true,
  minMatchCharLength: 2,
};

/**
 * Creates a new Fuse.js search instance with the given works data.
 */
export function createSearchIndex(works) {
  return new Fuse(works, FUSE_OPTIONS);
}

/**
 * Filters works by the language of their full text.
 * `all` is an explicit opt-in for the multilingual catalog view.
 */
export function filterByContentLanguage(works, language) {
  if (!language) return works;
  return works.filter((work) => hasContentInLanguage(work, language));
}

/**
 * Default content-language for a catalog view: the interface language when
 * it covers at least `minShare` of the works, otherwise 'all' (multilingual
 * view with per-card language badges). A poor-coverage language as default
 * would make the catalog look almost empty.
 */
export function getDefaultContentLanguage(works, language, minShare = 0.5) {
  if (!works?.length) return language;
  const covered = works.filter((work) => hasContentInLanguage(work, language)).length;
  return covered / works.length >= minShare ? language : 'all';
}

/**
 * Filters works by type (poem, song, prose).
 * Returns all works if typeFilter is null or 'all'.
 */
export function filterByType(works, typeFilter) {
  if (!typeFilter || typeFilter === 'all') return works;
  return works.filter((w) => w.type === typeFilter);
}

/**
 * Filters works by tags. A work matches if it has ANY of the selected tags.
 * Returns all works if selectedTags is empty.
 */
export function filterByTags(works, selectedTags) {
  if (!selectedTags || selectedTags.length === 0) return works;
  return works.filter((w) => w.tags?.some((tag) => selectedTags.includes(tag)));
}

/**
 * Sorts works by the given criteria.
 * @param {Array} works
 * @param {'relevance'|'alphabetical'|'author'|'date'|'language'} sortBy
 * @param {string} lang - Selected content language or 'all'
 * @param {string} interfaceLang - Language of the interface
 */
export function sortWorks(works, sortBy, lang = 'ce', interfaceLang = lang) {
  if (sortBy === 'date') {
    return [...works].sort((a, b) => new Date(b.date_added || 0) - new Date(a.date_added || 0));
  }
  if (!['alphabetical', 'language', 'author'].includes(sortBy)) return [...works];

  const locale = CONTENT_LANGUAGES.includes(interfaceLang) ? interfaceLang : undefined;
  const collator = new Intl.Collator(locale);
  // Resolve the displayed field once per card, including fallback translations.
  const entries = works.map((work) => {
    if (sortBy === 'author') {
      return { work, group: 0, label: getAuthorName(work.author, locale) || '' };
    }
    const language = getPreferredContentLanguage(work, lang);
    const group = sortBy === 'language' ? CONTENT_LANGUAGES.indexOf(language) : 0;
    const label = getTranslatedField(work, 'title', language).text;
    return { work, group, label };
  });
  entries.sort((a, b) => a.group - b.group || collator.compare(a.label, b.label));
  return entries.map(({ work }) => work);
}

/**
 * Extracts all unique tags from a list of works, sorted alphabetically.
 * The order is stable across page loads (no shuffle) so the tag cloud
 * is predictable for users and tests.
 */
export function getAllTags(works) {
  const tagSet = new Set();
  works.forEach((w) => w.tags?.forEach((tag) => tagSet.add(tag)));
  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

/**
 * Finds works similar to the given work based on shared tags.
 * Returns up to `limit` works, excluding the current one.
 */
export function findSimilarWorks(currentWork, allWorks, limit = 4) {
  if (!currentWork?.tags?.length) return [];

  return allWorks
    .filter((w) => w.id !== currentWork.id)
    .map((w) => ({
      ...w,
      // Score = number of shared tags
      similarityScore: w.tags?.filter((t) => currentWork.tags.includes(t)).length || 0,
    }))
    .filter((w) => w.similarityScore > 0)
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, limit);
}
