import CatalogGrid from './CatalogGrid';
import SearchBar from './SearchBar';

export default function CatalogView({ catalog, sectionClass, hideTypeFilter }) {
  const {
    query,
    setQuery,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    allTags,
    contentLanguage,
    setContentLanguage,
    results,
    visibleResults,
    visibleCount,
    showMore,
  } = catalog;

  return (
    <>
      <section className={`${sectionClass}__search`}>
        <SearchBar
          query={query}
          setQuery={setQuery}
          filters={filters}
          setFilters={setFilters}
          sortBy={sortBy}
          setSortBy={setSortBy}
          allTags={allTags}
          hideTypeFilter={hideTypeFilter}
          contentLanguage={contentLanguage}
          setContentLanguage={setContentLanguage}
        />
      </section>
      <section className={`${sectionClass}__results`}>
        <CatalogGrid
          results={results}
          visibleResults={visibleResults}
          visibleCount={visibleCount}
          showMore={showMore}
          contentLanguage={contentLanguage}
        />
      </section>
    </>
  );
}
