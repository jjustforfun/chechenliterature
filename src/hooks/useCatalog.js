import { useMemo } from 'react';
import { getAllTags } from '@/utils/searchUtils';
import { usePagination } from './usePagination';
import { useSearch } from './useSearch';

export function useCatalog(works, scope, fixedType) {
  const search = useSearch(works, { fixedType });
  const { query, filters, sortBy, contentLanguage, contentWorks, results } = search;
  const allTags = useMemo(() => getAllTags(contentWorks), [contentWorks]);
  const pagination = usePagination(
    JSON.stringify([scope, query, filters, sortBy, contentLanguage])
  );

  return {
    ...search,
    allTags,
    ...pagination,
    visibleResults: results.slice(0, pagination.visibleCount),
  };
}
