import { useMemo } from 'react';
import { getFieldInLanguage, getTranslatedField } from '@/utils/getTranslatedField';
import { getAvailableContentLanguages } from '@/utils/contentLanguage';

export function useWorkTranslation(work, contentLanguage, language, selectedTranslationLang) {
  const availableLanguages = useMemo(() => getAvailableContentLanguages(work), [work]);
  const activeText = getFieldInLanguage(work, 'text', contentLanguage);
  const titleLanguage = activeText.text
    ? contentLanguage
    : availableLanguages[0] || contentLanguage;
  const title = getFieldInLanguage(work, 'title', titleLanguage);
  const displayTitle = title.text ? title : getTranslatedField(work, 'title', titleLanguage);

  const otherLanguages = useMemo(
    () => availableLanguages.filter((lang) => lang !== contentLanguage),
    [availableLanguages, contentLanguage]
  );

  const translationLanguage = useMemo(() => {
    if (selectedTranslationLang && otherLanguages.includes(selectedTranslationLang)) {
      return selectedTranslationLang;
    }
    if (otherLanguages.includes(language)) return language;
    return otherLanguages[0] || null;
  }, [selectedTranslationLang, otherLanguages, language]);

  const translationText = translationLanguage
    ? getFieldInLanguage(work, 'text', translationLanguage)
    : { text: '', isFallback: false, language: null };
  const translationTitle = translationLanguage
    ? getFieldInLanguage(work, 'title', translationLanguage)
    : { text: '' };

  return {
    availableLanguages,
    activeText,
    titleLanguage,
    displayTitle,
    otherLanguages,
    translationLanguage,
    translationText,
    translationTitle,
  };
}
