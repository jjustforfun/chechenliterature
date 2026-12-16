import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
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

const VALID_TYPES = ['all', 'poem', 'song', 'prose'];
const VALID_SORTS = ['date', 'language', 'alphabetical', 'author'];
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
    sortBy: VALID_SORTS.includes(urlSort) ? urlSort : 'date',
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
export function useSearch(works) {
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
  const prevLanguageRef = useRef(language);
  const prevUrlQueryRef = useRef(debouncedQuery);

  // When the interface language changes, reset any explicit ?lang= override so
  // contentLanguage falls back to the new default without echoing back to URL.
  useEffect(() => {
    if (prevLanguageRef.current === language) return;
    prevLanguageRef.current = language;
    if (!searchParams.has('lang')) return;
    setSearchParams(
      (prev) => {
        if (!prev.has('lang')) return prev;
        const next = new URLSearchParams(prev);
        next.delete('lang');
        return next;
      },
      { replace: true }
    );
  }, [language, searchParams, setSearchParams]);

  // Sync the input buffer when URL ?q= changes externally (tag links, back/forward)
  useEffect(() => {
    if (prevUrlQueryRef.current !== debouncedQuery) {
      prevUrlQueryRef.current = debouncedQuery;
      setQuery(debouncedQuery);
    }
  }, [debouncedQuery]);

  // Debounce typing (300ms) before committing ?q= to URL searchParams
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed === debouncedQuery.trim()) return undefined;
    const timer = setTimeout(() => {
      prevUrlQueryRef.current = trimmed;
      setSearchParams(
        (prev) => {
          const currentQ = (prev.get('q') || '').trim();
          if (currentQ === trimmed) return prev;
          const next = new URLSearchParams(prev);
          if (trimmed) next.set('q', trimmed);
          else next.delete('q');
          return next;
        },
        { replace: true }
      );
    }, 300);
    return () => clearTimeout(timer);
  }, [query, debouncedQuery, setSearchParams]);

  const setFilters = useCallback(
    (updater) => {
      setSearchParams(
        (prev) => {
          const current = parseSearchState(prev, defaultContentLanguage).filters;
          const nextFilters = typeof updater === 'function' ? updater(current) : updater;
          const next = new URLSearchParams(prev);
          next.delete('type');
          next.delete('tag');
          next.delete('tags');
          if (
            nextFilters?.type &&
            VALID_TYPES.includes(nextFilters.type) &&
            nextFilters.type !== 'all'
          ) {
            next.set('type', nextFilters.type);
          }
          const cleanTags = Array.from(
            new Set((nextFilters?.tags || []).map((t) => String(t).trim()).filter(Boolean))
          );
          for (const tag of cleanTags) {
            next.append('tag', tag);
          }
          return next.toString() === prev.toString() ? prev : next;
        },
        { replace: true }
      );
    },
    [defaultContentLanguage, setSearchParams]
  );

  const setSortBy = useCallback(
    (nextSort) => {
      const resolved = VALID_SORTS.includes(nextSort) ? nextSort : 'date';
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (resolved === 'date') next.delete('sort');
          else next.set('sort', resolved);
          return next.toString() === prev.toString() ? prev : next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setContentLanguage = useCallback(
    (nextLang) => {
      const resolved = VALID_LANGS.includes(nextLang) ? nextLang : defaultContentLanguage;
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (resolved === defaultContentLanguage) next.delete('lang');
          else next.set('lang', resolved);
          return next.toString() === prev.toString() ? prev : next;
        },
        { replace: true }
      );
    },
    [defaultContentLanguage, setSearchParams]
  );

  const contentWorks = useMemo(
    () => filterByContentLanguage(works, contentLanguage),
    [works, contentLanguage]
  );

  // Create Fuse.js index using only the selected content language's works.
  const fuseIndex = useMemo(() => createSearchIndex(contentWorks), [contentWorks]);

  // Compute results: text search → type filter → tag filter → sort
  const results = useMemo(() => {
    let result;

    // Step 1: Text search (or return all if no query)
    if (debouncedQuery.trim()) {
      result = fuseIndex.search(debouncedQuery).map((r) => r.item);
    } else {
      result = [...contentWorks];
    }

    // Step 2: Filter by type
    result = filterByType(result, filters.type);

    // Step 3: Filter by tags
    result = filterByTags(result, filters.tags);

    // Step 4: Sort (only when no text query, to preserve relevance ranking)
    if (!debouncedQuery.trim()) {
      result = sortWorks(result, sortBy, contentLanguage === 'all' ? language : contentLanguage);
    }

    return result;
  }, [debouncedQuery, contentWorks, fuseIndex, filters, sortBy, language, contentLanguage]);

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
