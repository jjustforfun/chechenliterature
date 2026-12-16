import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/hooks/useTranslation';
import './LanguageSwitcher.css';

import nokhchiychoFlag from '@/assets/flags/nokhchiycho.svg';
import russiaFlag from '@/assets/flags/russia.svg';
import ukFlag from '@/assets/flags/uk.svg';
import franceFlag from '@/assets/flags/france.svg';

const FLAGS = {
  ce: nokhchiychoFlag,
  ru: russiaFlag,
  en: ukFlag,
  fr: franceFlag,
};

const LanguageSwitcher = () => {
  const { language, setLanguage, languages } = useLanguage();

  const { t } = useTranslation();

  return (
    <div className="language-switcher">
      {languages.map((lang) => (
        <button
          key={lang}
          type="button"
          className={`lang-btn ${language === lang ? 'lang-btn--active' : ''}`}
          aria-pressed={language === lang}
          aria-label={t(`language_${lang}`)}
          onClick={() => setLanguage(lang)}
        >
          <img src={FLAGS[lang]} alt="" className="lang-flag" />
          <span className="lang-label">{lang.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
