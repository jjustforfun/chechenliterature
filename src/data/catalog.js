import indexData from './index.json';
import { getAuthorName } from '@/utils/authorName';

/**
 * Lightweight catalog: index.json is self-sufficient (titles, previews and
 * available_languages are frozen at generation time by generate-index).
 * Full texts (poems/songs/prose.json, ~1 Mo) are NOT bundled here — they are
 * lazy-loaded by genre for work-detail pages.
 */
export const catalogWorks = indexData.map((catalogWork) => ({
  ...catalogWork,
  // Latin transcriptions of the author name, used for search and sorting
  // when the interface language is English or French.
  author_en: getAuthorName(catalogWork.author, 'en'),
  author_fr: getAuthorName(catalogWork.author, 'fr'),
}));

const catalogById = new Map(catalogWorks.map((work) => [work.id, work]));

export function findCatalogWork(id) {
  return catalogById.get(id);
}

const loaders = {
  poem: () => import('./poems.json'),
  song: () => import('./songs.json'),
  prose: () => import('./prose.json'),
};
const collections = new Map();

export async function loadWork(type, id) {
  if (findCatalogWork(id)?.type !== type || !Object.hasOwn(loaders, type)) return null;
  if (!collections.has(type)) {
    const pending = loaders[type]()
      .then(({ default: works }) => new Map(works.map((work) => [work.id, work])))
      .catch((error) => {
        collections.delete(type);
        throw error;
      });
    collections.set(type, pending);
  }
  return (await collections.get(type)).get(id) || null;
}
