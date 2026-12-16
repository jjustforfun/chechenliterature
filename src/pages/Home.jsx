import { LANGUAGES } from '@/catalogConfig';
import CatalogView from '@/components/features/CatalogView';
import { useCatalog } from '@/hooks/useCatalog';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/hooks/useTranslation';
import { getPreferredContentLanguage } from '@/utils/contentLanguage';
import { buildCanonicalUrl, buildPageTitle, setPageMeta } from '@/utils/pageMeta';
import Button from '@/components/ui/Button';
import { catalogWorks } from '@/data/catalog';
import './Home.css';

export default function Home() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const catalog = useCatalog(catalogWorks);
  const { contentWorks, contentLanguage } = catalog;

  const handleRandomWork = () => {
    const pool = contentWorks.length > 0 ? contentWorks : catalogWorks;
    if (!pool.length) return;
    const randomWork = pool[Math.floor(Math.random() * pool.length)];
    const displayLang = getPreferredContentLanguage(randomWork, contentLanguage || language);
    navigate(`/${randomWork.type}/${randomWork.id}?lang=${displayLang}`);
  };

  useEffect(() => {
    setPageMeta({
      title: buildPageTitle([t('home_hero_title')], t('site_title')),
      description: t('site_description'),
      canonicalPath: '/',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: t('site_title'),
        alternateName: ['Нохчийн дош', 'Noxçiyn Doş', 'Chechen Literature Portal'],
        url: buildCanonicalUrl('/'),
        inLanguage: LANGUAGES,
        description: t('site_description'),
        potentialAction: {
          '@type': 'SearchAction',
          target: `${buildCanonicalUrl('/')}?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    });
  }, [t]);

  return (
    <div className="home">
      {/* Hero Section — also serves as canonical answer block for AI crawlers */}
      <section className="home__hero">
        <h1 className="home__hero-title">{t('home_hero_title')}</h1>
        <p className="home__hero-subtitle">{t('home_hero_subtitle')}</p>
        <div className="home__hero-actions">
          <Button variant="secondary" size="sm" onClick={handleRandomWork}>
            {t('random_work')}
          </Button>
        </div>
      </section>

      <CatalogView catalog={catalog} sectionClass="home" />
    </div>
  );
}
