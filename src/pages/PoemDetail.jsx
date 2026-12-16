import { catalogTagPath } from '@/utils/catalogTagPath';
import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import {
  useParams,
  Link,
  Navigate,
  useSearchParams,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/hooks/useTranslation';
import { useWorkTranslation } from '@/hooks/useWorkTranslation';
import {
  CONTENT_LANGUAGES,
  getLanguageLabelKey,
  hasContentInLanguage,
} from '@/utils/contentLanguage';
import { findSimilarWorks } from '@/utils/searchUtils';
import { getWorkAuthor, isNamedAuthor } from '@/utils/authorName';
import { FONT_SCALES, useReadingPreferences } from '@/hooks/useReadingPreferences';
import { useWork } from '@/hooks/useWork';
import { useWorkMetadata } from '@/hooks/useWorkMetadata';
import WorkText from '@/components/features/WorkText';
import { shareLink } from '@/utils/shareLink';
import { isSafeHttpUrl } from '@/utils/urlValidation';
import SimilarWorks from '@/components/features/SimilarWorks';
import Tag from '@/components/ui/Tag';
import Button from '@/components/ui/Button';
import { catalogWorks, findCatalogWork } from '@/data/catalog';
import './PoemDetail.css';

export default function PoemDetail() {
  const { id } = useParams();
  const { pathname, search, hash } = useLocation();
  const entry = findCatalogWork(id);
  const genre = pathname.split('/')[1];
  if (entry && entry.type !== genre) {
    return <Navigate to={{ pathname: `/${entry.type}/${entry.id}`, search, hash }} replace />;
  }
  return <WorkDetail key={`${genre}/${id}`} id={id} genre={genre} />;
}

function WorkDetail({ id, genre }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const { language } = useLanguage();
  const { t } = useTranslation();
  const requestedContentLanguage = searchParams.get('lang');
  const contentLanguage = CONTENT_LANGUAGES.includes(requestedContentLanguage)
    ? requestedContentLanguage
    : language;
  const selectContentLanguage = (lang) => {
    const next = new URLSearchParams(searchParams);
    next.set('lang', lang);
    navigate({ pathname, search: next.toString(), hash }, { preventScrollReset: true });
    if (selectedTranslationLang === lang) setSelectedTranslationLang(null);
  };
  const [translationMode, setTranslationMode] = useState('none'); // 'none' | 'parallel' | 'below'
  const [selectedTranslationLang, setSelectedTranslationLang] = useState(null);
  const { fontScaleIndex, updateFontScale } = useReadingPreferences();
  const [shareState, setShareState] = useState('idle'); // 'idle' | 'shared' | 'copied'
  const { work, isLoading, loadError } = useWork(genre, id);

  useLayoutEffect(() => {
    if (!isLoading && !loadError) document.getElementById('static-content')?.remove();
  }, [isLoading, loadError]);

  const {
    availableLanguages,
    activeText,
    titleLanguage,
    displayTitle,
    otherLanguages,
    translationLanguage,
    translationText,
    translationTitle,
  } = useWorkTranslation(work, contentLanguage, language, selectedTranslationLang);

  const similarWorks = useMemo(() => {
    if (!work) return [];
    const languageWorks = catalogWorks.filter((catalogWork) =>
      hasContentInLanguage(catalogWork, language)
    );
    return findSimilarWorks(work, languageWorks);
  }, [work, language]);

  useEffect(() => setShareState('idle'), [id, contentLanguage]);

  const handleShare = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', contentLanguage);
    setShareState(await shareLink(navigator, url.href, document.title));
  };

  useWorkMetadata({
    work,
    isLoading,
    loadError,
    language,
    contentLanguage,
    titleLanguage,
    displayTitleText: displayTitle.text,
    activeBodyText: activeText.text,
    availableLanguages,
    t,
  });

  if (isLoading) {
    return (
      <div className="poem-detail poem-detail--loading">
        <p>{t('loading')}</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="poem-detail poem-detail--error" role="alert">
        <h1>{t('load_error_title')}</h1>
        <div className="poem-detail__error-actions">
          <Button type="button" variant="secondary" onClick={() => window.location.reload()}>
            {t('retry')}
          </Button>
          <Link to="/" className="btn btn--primary btn--md">
            {t('go_home')}
          </Link>
        </div>
      </div>
    );
  }

  if (!work) {
    return (
      <div className="poem-detail poem-detail--not-found">
        <h1>{t('page_not_found')}</h1>
        <Link to="/">{t('go_home')}</Link>
      </div>
    );
  }

  const languageLabel = t(getLanguageLabelKey(contentLanguage));
  const textUnavailableMessage = t('text_unavailable').replace('{language}', languageLabel);
  const authorName = getWorkAuthor(work, language);
  const externalLinks = (work.external_links || [])
    .map((link) => {
      if (typeof link === 'string') {
        const url = link.trim();
        return isSafeHttpUrl(url) ? { label: url, url } : null;
      }
      if (isSafeHttpUrl(link?.url)) {
        return { ...link, url: link.url.trim() };
      }
      return null;
    })
    .filter(Boolean);

  const isParallel = translationMode === 'parallel' && activeText.text && translationText.text;

  return (
    <article
      className={`poem-detail${isParallel ? ' poem-detail--parallel' : ''}`}
      data-font-scale={fontScaleIndex}
    >
      {/* Canonical answer block for AI crawlers */}
      <div className="poem-detail__meta-block">
        <p>
          «{displayTitle.text}» —{' '}
          {work.type === 'poem'
            ? t('filter_poems').toLowerCase()
            : work.type === 'song'
              ? t('filter_songs').toLowerCase()
              : t('filter_prose').toLowerCase()}{' '}
          {isNamedAuthor(work.author) ? `${t('author_label').toLowerCase()}: ` : ''}
          {authorName}
          {work.author_years && ` (${work.author_years})`}.
          {work.year_written && ` ${t('year_label')}: ${work.year_written}.`}
        </p>
      </div>

      <header className="poem-detail__header">
        <span className="poem-detail__type">
          {work.type === 'poem'
            ? t('filter_poems')
            : work.type === 'song'
              ? t('filter_songs')
              : t('filter_prose')}
        </span>
        <h1 className="poem-detail__title" lang={displayTitle.language}>
          {displayTitle.text}
        </h1>
        <span className="poem-detail__content-language">
          {t('content_language_label')}: {t(getLanguageLabelKey(titleLanguage))}
        </span>
        <div className="poem-detail__author-info">
          <Link className="poem-detail__author" to={`/author/${encodeURIComponent(work.author)}`}>
            {authorName}
          </Link>
          {work.author_years && <span className="poem-detail__years">({work.author_years})</span>}
        </div>
        {work.year_written && (
          <span className="poem-detail__year">
            {t('year_label')}: {work.year_written}
          </span>
        )}
      </header>

      <div className="poem-detail__actions">
        <div className="poem-detail__font-controls" role="group" aria-label={t('font_size_label')}>
          <button
            type="button"
            className="poem-detail__font-btn"
            onClick={() => updateFontScale(fontScaleIndex - 1)}
            disabled={fontScaleIndex === 0}
            aria-label={t('font_size_decrease')}
            title={t('font_size_decrease')}
          >
            A−
          </button>
          <button
            type="button"
            className="poem-detail__font-btn"
            onClick={() => updateFontScale(fontScaleIndex + 1)}
            disabled={fontScaleIndex === FONT_SCALES.length - 1}
            aria-label={t('font_size_increase')}
            title={t('font_size_increase')}
          >
            A+
          </button>
        </div>

        {availableLanguages.length > 1 && activeText.text && (
          <div className="poem-detail__lang-pills">
            {availableLanguages.map((lang) => (
              <button
                key={lang}
                type="button"
                className={`poem-detail__lang-pill${lang === contentLanguage ? ' active' : ''}`}
                aria-pressed={lang === contentLanguage}
                onClick={() => selectContentLanguage(lang)}
              >
                {t(getLanguageLabelKey(lang))}
              </button>
            ))}
          </div>
        )}

        <Button variant="secondary" size="sm" onClick={handleShare}>
          {shareState === 'copied'
            ? `✓ ${t('link_copied')}`
            : shareState === 'shared'
              ? `✓ ${t('share')}`
              : t('share')}
        </Button>
      </div>

      {shareState === 'error' && <p role="status">{t('share_error')}</p>}

      {/* Tags */}
      {work.tags?.length > 0 && (
        <div className="poem-detail__tags">
          {work.tags.map((tag) => (
            <Tag key={tag} label={tag} to={catalogTagPath(tag)} />
          ))}
        </div>
      )}

      {/* Translation mode controls */}
      {activeText.text && translationText.text && (
        <div className="poem-detail__translation-controls">
          <Button
            aria-pressed={translationMode === 'parallel'}
            variant={translationMode === 'parallel' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setTranslationMode(translationMode === 'parallel' ? 'none' : 'parallel')}
          >
            ⇄ {t('parallel_view')} ({t(getLanguageLabelKey(translationLanguage))})
          </Button>
          <Button
            aria-pressed={translationMode === 'below'}
            variant={translationMode === 'below' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setTranslationMode(translationMode === 'below' ? 'none' : 'below')}
          >
            {translationMode === 'below' ? '▲ ' : '▼ '}
            {t('show_translation')} ({t(getLanguageLabelKey(translationLanguage))})
          </Button>
          {otherLanguages.length > 1 && translationMode !== 'none' && (
            <select
              className="poem-detail__translation-select"
              value={translationLanguage}
              onChange={(e) => setSelectedTranslationLang(e.target.value)}
              aria-label={t('available_languages_label')}
            >
              {otherLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {t(getLanguageLabelKey(lang))}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* Main text (or parallel side-by-side view) */}
      <div className={`poem-detail__text${isParallel ? ' poem-detail__text--parallel' : ''}`}>
        {activeText.text ? (
          isParallel ? (
            <div className="poem-detail__parallel-grid animate-fade-in">
              <div className="poem-detail__parallel-col">
                <div className="poem-detail__parallel-header">
                  <span className="poem-detail__parallel-lang">
                    {t(getLanguageLabelKey(contentLanguage))}
                  </span>
                  {displayTitle.text && (
                    <h2 className="poem-detail__parallel-title" lang={displayTitle.language}>
                      {displayTitle.text}
                    </h2>
                  )}
                </div>
                <div
                  className={`poem-detail__text-content${
                    work.type === 'prose' ? ' poem-detail__text-content--prose' : ''
                  }`}
                >
                  <WorkText
                    text={activeText.text}
                    language={activeText.language}
                    genre={work.type}
                  />
                </div>
              </div>

              <div className="poem-detail__parallel-col poem-detail__parallel-col--translation">
                <div className="poem-detail__parallel-header">
                  <span className="poem-detail__parallel-lang">
                    {t(getLanguageLabelKey(translationLanguage))}
                  </span>
                  {translationTitle.text && (
                    <h2 className="poem-detail__parallel-title" lang={translationTitle.language}>
                      {translationTitle.text}
                    </h2>
                  )}
                </div>
                <div
                  className={`poem-detail__translation-text${
                    work.type === 'prose' ? ' poem-detail__translation-text--prose' : ''
                  }`}
                >
                  <WorkText
                    text={translationText.text}
                    language={translationText.language}
                    genre={work.type}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`poem-detail__text-content${
                work.type === 'prose' ? ' poem-detail__text-content--prose' : ''
              }`}
            >
              <WorkText text={activeText.text} language={activeText.language} genre={work.type} />
            </div>
          )
        ) : (
          <div className="poem-detail__unavailable">
            <p className="poem-detail__fallback-notice">{textUnavailableMessage}</p>
            {availableLanguages.length > 0 && (
              <div className="poem-detail__available-languages">
                <span>{t('available_languages_label')}:</span>
                {availableLanguages.map((availableLanguage) => (
                  <Button
                    key={availableLanguage}
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      selectContentLanguage(availableLanguage);
                      setTranslationMode('none');
                    }}
                  >
                    {t(getLanguageLabelKey(availableLanguage))}
                  </Button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Below translation view */}
      {activeText.text && translationText.text && translationMode === 'below' && (
        <div className="poem-detail__translation animate-fade-in">
          {translationTitle.text && (
            <h2 className="poem-detail__translation-heading" lang={translationTitle.language}>
              {translationTitle.text}
            </h2>
          )}
          <div
            className={`poem-detail__translation-text${
              work.type === 'prose' ? ' poem-detail__translation-text--prose' : ''
            }`}
          >
            <WorkText
              text={translationText.text}
              language={translationText.language}
              genre={work.type}
            />
          </div>
        </div>
      )}

      {/* External links */}
      {externalLinks.length > 0 && (
        <div className="poem-detail__links">
          <h3>{t('external_links')}</h3>
          <ul>
            {externalLinks.map((link, i) => (
              <li key={i}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label || link.url}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Source */}
      {work.source && (
        <p className="poem-detail__source">
          {t('source_label')}: {work.source}
        </p>
      )}

      {/* Similar works */}
      <SimilarWorks works={similarWorks} contentLanguage={language} />
    </article>
  );
}
