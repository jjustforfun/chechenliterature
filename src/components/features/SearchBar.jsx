import { useLayoutEffect, useRef, useState } from 'react';
import { WORK_TYPES } from '@/catalogConfig';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/hooks/useTranslation';
import { CONTENT_LANGUAGES } from '@/utils/contentLanguage';
import Input from '../ui/Input';
import Tag from '../ui/Tag';
import './SearchBar.css';

const SearchIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const SearchBar = ({
  query,
  setQuery,
  filters,
  setFilters,
  sortBy,
  setSortBy,
  allTags = [],
  hideTypeFilter = false,
  contentLanguage,
  setContentLanguage,
}) => {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const [showAllTags, setShowAllTags] = useState(false);
  const tagsRef = useRef(null);
  const [tagsOverflow, setTagsOverflow] = useState(false);
  const selectedContentLanguage = contentLanguage || language;

  useLayoutEffect(() => {
    const panel = tagsRef.current;
    if (!panel) return undefined;
    const measure = () => {
      const bottom = panel.getBoundingClientRect().bottom + 1;
      const tags = Array.from(panel.children);
      const clipped = tags.map(
        (tag) => !showAllTags && tag.getBoundingClientRect().bottom > bottom
      );
      tags.forEach((tag, index) => tag.toggleAttribute('inert', clipped[index]));
      setTagsOverflow(clipped.some(Boolean));
    };
    measure();
    const observer = new window.ResizeObserver(measure);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [allTags, showAllTags, filters.tags]);

  const handleTypeChange = (type) => {
    setFilters((prev) => ({ ...prev, type }));
  };

  const handleTagToggle = (tag) => {
    setFilters((prev) => {
      const tags = prev.tags || [];
      if (tags.includes(tag)) {
        return { ...prev, tags: tags.filter((t) => t !== tag) };
      }
      return { ...prev, tags: [...tags, tag] };
    });
  };

  const types = ['all', ...WORK_TYPES];
  const showTagsToggle = tagsOverflow || showAllTags;

  return (
    <div className="search-bar">
      <Input
        aria-label={t('search_placeholder')}
        icon={<SearchIcon />}
        placeholder={t('search_placeholder')}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="search-bar__filters">
        {!hideTypeFilter && (
          <div className="search-bar__types">
            {types.map((type) => (
              <button
                key={type}
                type="button"
                className={`search-bar__type-btn ${filters.type === type ? 'active' : ''}`}
                aria-pressed={filters.type === type}
                onClick={() => handleTypeChange(type)}
              >
                {t(
                  type === 'all'
                    ? 'filter_all'
                    : type === 'prose'
                      ? 'filter_prose'
                      : `filter_${type}s`
                )}
              </button>
            ))}
          </div>
        )}

        <div className="search-bar__content-language">
          <label className="search-bar__content-language-label" htmlFor="content-language">
            {t('content_language_label')}
          </label>
          <select
            id="content-language"
            className="search-bar__content-language-select"
            value={selectedContentLanguage}
            onChange={(e) => setContentLanguage?.(e.target.value)}
          >
            {CONTENT_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {t(`language_${lang}`)}
              </option>
            ))}
            <option value="all">{t('content_language_all')}</option>
          </select>
        </div>

        <div className="search-bar__sort">
          <label className="search-bar__sort-label" htmlFor="sort-by">
            {t('sort_label')}
          </label>
          <select
            id="sort-by"
            className="search-bar__sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {(query.trim() || sortBy === 'relevance') && (
              <option value="relevance">{t('sort_relevance')}</option>
            )}
            <option value="date">{t('sort_by_date')}</option>
            <option value="language">{t('sort_by_language')}</option>
            <option value="alphabetical">{t('sort_alphabetical')}</option>
            <option value="author">{t('sort_by_author')}</option>
          </select>
        </div>
      </div>

      {filters.tags.length > 0 && (
        <div className="search-bar__tags search-bar__tags--expanded">
          {filters.tags.map((tag) => (
            <Tag key={tag} label={tag} active onClick={() => handleTagToggle(tag)} />
          ))}
        </div>
      )}

      {allTags.length > 0 && (
        <div className="search-bar__tags-panel">
          <div className="search-bar__tags-header">
            <span className="search-bar__tags-label">{t('tags_label')}</span>
            {showTagsToggle && (
              <button
                type="button"
                className="search-bar__tags-toggle"
                onClick={() => setShowAllTags((v) => !v)}
                aria-expanded={showAllTags}
              >
                {showAllTags ? t('hide_tags') : `${t('show_all_tags')} (${allTags.length})`}
              </button>
            )}
          </div>
          <div
            ref={tagsRef}
            className={`search-bar__tags ${showAllTags ? 'search-bar__tags--expanded' : ''}`}
          >
            {allTags
              .filter((tag) => !filters.tags.includes(tag))
              .map((tag) => (
                <Tag
                  key={tag}
                  label={tag}
                  active={filters.tags?.includes(tag)}
                  onClick={() => handleTagToggle(tag)}
                />
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
