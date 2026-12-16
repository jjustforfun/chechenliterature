import { LANGUAGES, WORK_TYPES } from '@/catalogConfig';
import CatalogView from '@/components/features/CatalogView';
import { useCatalog } from '@/hooks/useCatalog';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from '@/hooks/useTranslation';
import { buildCanonicalUrl, buildPageTitle, setPageMeta } from '@/utils/pageMeta';
import { catalogWorks } from '@/data/catalog';
import NotFound from './NotFound';
import './Category.css';

export default function Category() {
  const { type } = useParams(); // 'poem', 'song', 'prose'
  const { t } = useTranslation();

  // Pre-filter catalog data by type. useSearch applies content-language filtering.
  const categoryWorks = useMemo(() => catalogWorks.filter((w) => w.type === type), [type]);

  const catalog = useCatalog(categoryWorks, type, type);
  const { contentWorks } = catalog;

  // Map type to translation key
  const titleKey = type === 'poem' ? 'nav_poems' : type === 'song' ? 'nav_songs' : 'nav_prose';

  useEffect(() => {
    if (!WORK_TYPES.includes(type)) return;
    const canonicalPath = `/category/${type}`;
    setPageMeta({
      title: buildPageTitle([t(titleKey)], t('site_title')),
      description: `${t(titleKey)} (${categoryWorks.length}) — ${t('site_description')}`,
      canonicalPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: t(titleKey),
        url: buildCanonicalUrl(canonicalPath),
        numberOfItems: categoryWorks.length,
        inLanguage: LANGUAGES,
      },
    });
  }, [t, titleKey, type, categoryWorks.length]);

  if (!WORK_TYPES.includes(type)) {
    return <NotFound />;
  }

  return (
    <div className="category">
      <header className="category__header">
        <h1 className="category__title">{t(titleKey)}</h1>
        <p className="category__count">
          {contentWorks.length} {t(titleKey).toLowerCase()}
        </p>
      </header>

      <CatalogView catalog={catalog} sectionClass="category" hideTypeFilter />
    </div>
  );
}
