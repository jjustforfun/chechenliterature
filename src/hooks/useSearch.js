import { WORK_TYPES } from '@/catalogConfig';
import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigationType, useSearchParams } from 'react-router-dom';
import {
  createSearchIndex,
  filterByContentLanguage,
  filterByType,
  filterByTags,
  getDefaultContentLanguage,
  sortWorks,
} from '../utils/searchUtils';
import { CONTENT_LANGUAGES } from '../utils/contentLanguage';
import { useLanguage } from '../context/LanguageContext';

const VALID_TYPES = ['all', ...WORK_TYPES];
// Relevance is the implicit order only while a search is active.
const EXPLICIT_SORTS = ['date', 'language', 'alphabetical', 'author'];
const VALID_LANGS = [...CONTENT_LANGUAGES, 'all'];

export function parseSearchState(searchParams, defaultContentLanguage) {
  const urlQuery = searchParams.get('q') || '';
  const urlType = searchParams.get('type');
  const urlSort = searchParams.get('sort');
  const urlLang = searchParams.get('lang');
  const urlTags = Array.from(
    new Set(
      [...searchParams.getAll('tag'), ...(searchParams.get('tags')?.split(',') || [])]
        .map((t) => t.trim())
        .filter(Boolean)
    )
  );

  return {
    debouncedQuery: urlQuery,
    filters: {
      type: VALID_TYPES.includes(urlType) ? urlType : 'all',
      tags: urlTags,
    },
    sortBy: EXPLICIT_SORTS.includes(urlSort) ? urlSort : urlQuery.trim() ? 'relevance' : 'date',
    contentLanguage: VALID_LANGS.includes(urlLang) ? urlLang : defaultContentLanguage,
  };
}

/**
 * Custom search hook with language-aware content filtering, debounced text
 * search, type/tag filters, sorting, and URL query parameter synchronization.
 *
 * URL searchParams are the single source of truth for filters/sort/lang/q;
 * only the live typing buffer (`query`) lives in local state for debouncing.
 *
 * @param {Array} works - Array of literary work objects (from index.json)
 * @returns {Object} Search state and setters
 */
export function useSearch(works, { fixedType } = {}) {
  const { language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultContentLanguage = useMemo(
    () => getDefaultContentLanguage(works, language),
    [works, language]
  );

  const { debouncedQuery, filters, sortBy, contentLanguage } = useMemo(
    () => parseSearchState(searchParams, defaultContentLanguage),
    [searchParams, defaultContentLanguage]
  );

  const [query, setQuery] = useState(debouncedQuery);
  const prevUrlQueryRef = useRef(debouncedQuery);
  const { key, pathname, search } = useLocation();
  const navigationType = useNavigationType();

  // Links and history discard pending input even when both URLs omit q.
  // Local filter changes replace the current entry and preserve typing.
  useEffect(() => {
    if (navigationType !== 'REPLACE' || prevUrlQueryRef.current !== debouncedQuery) {
      prevUrlQueryRef.current = debouncedQuery;
      setQuery(debouncedQuery);
    }
  }, [key, navigationType, debouncedQuery]);

  // A filter change commits the current input and the filter in one navigation.
  const commitSearch = useCallback(
    (update) => {
      const next = new URLSearchParams(searchParams);
      const trimmed = query.trim();
      if (trimmed) next.set('q', trimmed);
      else next.delete('q');
      if (next.get('sort') === 'relevance') next.delete('sort');
      update?.(next);
      if (next.toString() === searchParams.toString()) return;
      prevUrlQueryRef.current = trimmed;
      setSearchParams(next, { replace: true });
    },
    [query, searchParams, setSearchParams]
  );

  useEffect(() => {
    if (query.trim() === debouncedQuery.trim()) return undefined;
    const timer = setTimeout(() => {
      // BrowserRouter updates history before React commits the next screen.
      // A timer expiring in that interval still has the previous search params.
      if (window.location.pathname !== pathname || window.location.search !== search) return;
      commitSearch();
    }, 300);
    return () => clearTimeout(timer);
  }, [query, debouncedQuery, commitSearch, key, pathname, search]);

  const setFilters = useCallback(
    (updater) => {
      const nextFilters = typeof updater === 'function' ? updater(filters) : updater;
      commitSearch((next) => {
        next.delete('type');
        next.delete('tag');
        next.delete('tags');
        if (VALID_TYPES.includes(nextFilters?.type) && nextFilters.type !== 'all') {
          next.set('type', nextFilters.type);
        }
        const tags = (nextFilters?.tags || []).map((tag) => String(tag).trim()).filter(Boolean);
        for (const tag of new Set(tags)) next.append('tag', tag);
      });
    },
    [filters, commitSearch]
  );

  const setSortBy = useCallback(
    (nextSort) => {
      commitSearch((next) => {
        if (nextSort === 'relevance') next.delete('sort');
        else next.set('sort', EXPLICIT_SORTS.includes(nextSort) ? nextSort : 'date');
      });
    },
    [commitSearch]
  );

  const setContentLanguage = useCallback(
    (nextLang) => {
      commitSearch((next) => {
        next.set('lang', VALID_LANGS.includes(nextLang) ? nextLang : defaultContentLanguage);
      });
    },
    [defaultContentLanguage, commitSearch]
  );

  const contentWorks = useMemo(
    () => filterByContentLanguage(works, contentLanguage),
    [works, contentLanguage]
  );

  // Create Fuse.js index using only the selected content language's works.
  const hasQuery = Boolean(debouncedQuery.trim());
  const fuseIndex = useMemo(
    () => (hasQuery ? createSearchIndex(contentWorks) : null),
    [hasQuery, contentWorks]
  );

  // Compute results: text search → type filter → tag filter → sort
  const results = useMemo(() => {
    let result;

    // Step 1: Text search (or return all if no query)
    if (fuseIndex) {
      result = fuseIndex.search(debouncedQuery).map((r) => r.item);
    } else {
      result = [...contentWorks];
    }

    // Step 2: Filter by type
    result = filterByType(result, fixedType || filters.type);

    // Step 3: Filter by tags
    result = filterByTags(result, filters.tags);

    result = sortWorks(result, sortBy, contentLanguage, language);

    return result;
  }, [
    debouncedQuery,
    contentWorks,
    fuseIndex,
    filters,
    sortBy,
    language,
    contentLanguage,
    fixedType,
  ]);

  return {
    query,
    setQuery,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    results,
    contentWorks,
    contentLanguage,
    setContentLanguage,
  };
}
