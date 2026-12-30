/**
 * Author name transliteration.
 *
 * Author names are stored in the data files in Chechen Cyrillic (e.g.
 * "Муса Гешаев"), because they are the canonical names used in the source
 * archive. When the interface language is English or French, those names are
 * rendered in Latin script so that non-Cyrillic readers can read and
 * pronounce them:
 *
 *   - English: Musa Geshayev        (Musa Geshayev)
 *   - French:  Moussa Gechayev      (Moussa Gechayev)
 *
 * The table below holds the reviewed spelling of every author currently in
 * the catalog. New authors are transliterated automatically by the fallback
 * rules, but should be added to the table as soon as they appear so the
 * spelling can be reviewed.
 */

/**
 * Attributions collectives / anonymes stockées dans `work.author` (ex. "Халкъан"
 * pour les poèmes et chants populaires, qui n'est pas un nom de personne).
 */
const NON_AUTHOR_LABELS = {
  Халкъан: {
    ce: 'Халкъан',
    ru: 'Народное (фольклор)',
    en: 'Chechen folklore',
    fr: 'Folklore tchétchène',
  },
  'Anonyme tchétchène': {
    ce: 'Нохчийн аноним',
    ru: 'Чеченский аноним',
    en: 'Chechen anonymous',
    fr: 'Anonyme tchétchène',
  },
};

const AUTHOR_NAMES = {
  'Абуева Хадижат': { en: 'Abuyeva Khadizhat', fr: 'Abouyeva Khadijat' },
  'Абузар Айдамиров': { en: 'Abuzar Aydamirov', fr: 'Abouzar Aydamirov' },
  'Адам Ахматукаев': { en: 'Adam Akhatukayev', fr: 'Adam Akhatoukayev' },
  'Аза Атагинская': { en: 'Aza Ataginskaya', fr: 'Aza Ataginskaya' },
  'Алла Дудаева': { en: 'Alla Dudayeva', fr: 'Alla Doudayeva' },
  'Альберт Батукаев': { en: 'Albert Batukayev', fr: 'Albert Batoukayev' },
  'Апти Бисултанов': { en: 'Apti Bisultanov', fr: 'Apti Bissoultanov' },
  'Гайрбекова Маряьм': { en: 'Gairbekova Maryam', fr: 'Gaïrbekova Maryam' },
  'Гапур Алиев': { en: 'Gapur Aliyev', fr: 'Gapour Aliev' },
  'Асет Халикова': { en: 'Aset Khalikova', fr: 'Asset Khalikova' },
  'Ахмад Сулейманов': { en: 'Akhmad Suleymanov', fr: 'Akhmad Souleymanov' },
  'Ахьмад Нажаев': { en: 'Akhmad Nazhayev', fr: 'Akhmad Najaïev' },
  'Байхаджиев Зайнди': { en: 'Baykhadzhiyev Zayndi', fr: 'Baykhadjiev Zayndi' },
  'Бана Гайтукаева': { en: 'Bana Gaytukayeva', fr: 'Bana Gaytoukayeva' },
  'Бексултанов Муса': { en: 'Beksultanov Musa', fr: 'Beksoultanov Moussa' },
  'Ваха Докаев': { en: 'Vakha Dokayev', fr: 'Vakha Dokayev' },
  'Вахид Аюбов': { en: 'Vakhid Ayubov', fr: 'Vakhid Ayoubov' },
  'Вахит Хаджимурадов': { en: 'Vakhit Khadzhimuradov', fr: 'Vakhit Khadjimouradov' },
  'Даудов Гилани': { en: 'Daudov Gilani', fr: 'Daoudov Gilani' },
  'Даудов Рамзан': { en: 'Daudov Ramzan', fr: 'Daoudov Ramzan' },
  'Джанаралиев Ӏимран': { en: 'Dzhanaraliyev Imran', fr: 'Djanaraliev Imran' },
  'Докка Кагерманов': { en: 'Dokka Kagermanov', fr: 'Dokka Kagermanov' },
  'Зайтемиров Сайдик': { en: 'Zaytemirov Saydik', fr: 'Zaytemirov Saydik' },
  'Залина Мусаева': { en: 'Zalina Musayeva', fr: 'Zalina Moussayeva' },
  'Заурбек Хамерзаев': { en: 'Zaurbek Khamerzayev', fr: 'Zaourbek Khamerzayev' },
  'Зелимхан Мусаев': { en: 'Zelimkhan Musayev', fr: 'Zelimkhan Moussaïev' },
  'Зелимхан Яндарбиев': { en: 'Zelimkhan Yandarbiyev', fr: 'Zelimkhan Yandarbiev' },
  'Зура Ицмеолорд': { en: 'Zura Itsmeolord', fr: 'Zoura Itsmeolord' },
  'Ибрагим Юсупов': { en: 'Ibragim Yusupov', fr: 'Ibragim Youssoupov' },
  'Ильман Юсупов': { en: 'Ilman Yusupov', fr: 'Ilman Youssoupov' },
  'Инуркаев Сулейман': { en: 'Inurkayev Suleyman', fr: 'Inourkayev Souleyman' },
  'Исмаил Керимов': { en: 'Ismail Kerimov', fr: 'Ismail Kerimov' },
  'Исмаил Хабаев': { en: 'Ismail Khabayev', fr: 'Ismail Khabayev' },
  'Исхан Матагов': { en: 'Iskhan Matagov', fr: 'Iskhan Matagov' },
  'Касумов Сайдмохьмад': { en: 'Kasumov Saydmokhmad', fr: 'Kassoumov Saydmokhmad' },
  'Къосам Оспанов': { en: 'Kosam Ospanov', fr: 'Kossam Ospanov' },
  'Лёма Ибрагимов': { en: 'Lyoma Ibragimov', fr: 'Lioma Ibragimov' },
  'Леча Абдулаев': { en: 'Lecha Abdulayev', fr: 'Letcha Abdoulayev' },
  'Магомед Мамакаев': { en: 'Magomed Mamakayev', fr: 'Magomed Mamakayev' },
  'Магомет Сулаев': { en: 'Magomet Sulayev', fr: 'Magomet Soulayev' },
  'Мансур Дагаев': { en: 'Mansur Dagayev', fr: 'Mansour Dagayev' },
  'Марем Нохчиева': { en: 'Marem Nokhchieva', fr: 'Marem Nokhtchieva' },
  'Мариет Ичаева': { en: 'Mariet Ichayeva', fr: 'Mariet Itchayeva' },
  'Межидов Сахьаб': { en: 'Mezhidov Sakhab', fr: 'Mejidov Sakhab' },
  'Микаил Исин Элдин': { en: 'Mikail Isin Eldin', fr: 'Mikail Isin Eldin' },
  'Минкаилов Хьаяби': { en: 'Minkailov Khayabi', fr: 'Minkailov Khayabi' },
  'Минцаев Ӏальви': { en: 'Mintsayev Alvi', fr: 'Mintsayev Alvi' },
  'Мохьмад Дикаев': { en: 'Mokhmad Dikayev', fr: 'Mokhmad Dikayev' },
  'Мохьмад Мамакаев': { en: 'Mokhmad Mamakayev', fr: 'Mokhmad Mamakayev' },
  'Мохьмад-Салахь Гадаев': { en: 'Mokhmad-Salakh Gadayev', fr: 'Mokhmad-Salakh Gadayev' },
  'Муса Ахмадов': { en: 'Musa Akhmadov', fr: 'Moussa Akhmadov' },
  'Муса Гешаев': { en: 'Musa Geshayev', fr: 'Moussa Gechayev' },
  'Насруди Ярычев': { en: 'Nasrudi Yarychev', fr: 'Nasrudi Yarytchev' },
  'Петимат Петирова': { en: 'Petimat Petirova', fr: 'Petimat Petirova' },
  'Раиса Ахматова': { en: 'Raisa Akhmatova', fr: 'Raissa Akhmatova' },
  'Рамазан Берзлоев': { en: 'Ramazan Berzloev', fr: 'Ramazan Berzloev' },
  'Рамзан Джамбулатов': { en: 'Ramzan Dzhambulatov', fr: 'Ramzan Djamboulatov' },
  'Роза Бино': { en: 'Rosa Bino', fr: 'Rosa Bino' },
  'Румиса Мамакаева': { en: 'Rumisa Mamakayeva', fr: 'Roumissa Mamakayeva' },
  'Руслан Ахтаханов': { en: 'Ruslan Akhtakhanov', fr: 'Rouslan Akhtakhanov' },
  'Саид-Хамзат Нунуев': { en: 'Said-Khamzat Nunuev', fr: 'Said-Khamzat Nounouev' },
  'Саид-Хасан Ойбуев': { en: 'Said-Khasan Oybuyev', fr: 'Said-Khassan Oybouyev' },
  'Саидов Билал': { en: 'Saidov Bilal', fr: 'Saidov Bilal' },
  'Сайдуллаев Хьасан': { en: 'Saydullayev Khasan', fr: 'Saydoullayev Khassan' },
  'Салман Айсханов': { en: 'Salman Ayskhanov', fr: 'Salman Ayskhanov' },
  'СаьӀид Гацаев': { en: 'Said Gatsayev', fr: 'Said Gatsayev' },
  'СаӀид Бадуев': { en: 'Said Baduyev', fr: 'Said Badouev' },
  'Сулейман Токкаев': { en: 'Suleyman Tokkayev', fr: 'Souleyman Tokkayev' },
  'Сулейманов Юсуп': { en: 'Suleymanov Yusup', fr: 'Souleymanov Youssoup' },
  'Умар Яричев': { en: 'Umar Yarychev', fr: 'Oumar Yarytchev' },
  'Фариза Цалдаева': { en: 'Fariza Tsaldayeva', fr: 'Fariza Tsaldayeva' },
  'Хава Ясмалина': { en: 'Khava Yasmalina', fr: 'Khava Yasmalina' },
  'Хамзат Магомадов': { en: 'Khamzat Magomadov', fr: 'Khamzat Magomadov' },
  'Хас-Магомед Хаджимурадов': {
    en: 'Khas-Magomed Khadzhimuradov',
    fr: 'Khas-Magomed Khadjimouradov',
  },
  'Хасаин Идрисов': { en: 'Khasain Idrisov', fr: 'Khassain Idrisov' },
  'Хеда Батаева': { en: 'Kheda Batayeva', fr: 'Kheda Bataïeva' },
  'Хизриев Адам': { en: 'Khizriyev Adam', fr: 'Khizriev Adam' },
  'Хьамзат Талхадов': { en: 'Khamzat Talkhadov', fr: 'Khamzat Talkhadov' },
  'Хьусайн Сатуев': { en: 'Khusayn Satuyev', fr: 'Khoussayn Satouyev' },
  'Шаид Рашидов': { en: 'Shaid Rashidov', fr: 'Chaid Rachidov' },
  'Шайхи Арсанукаев': { en: 'Shaikhi Arsanukayev', fr: 'Chaikhi Arsanoukayev' },
  'Шамсуддин Айсханов': { en: 'Shamsuddin Ayskhanov', fr: 'Chamsouddin Ayskhanov' },
  'Шарип Цуруев': { en: 'Sharip Tsuruyev', fr: 'Charip Tsourouyev' },
  'ШаӀрани Хасаров': { en: 'Sharani Khasarov', fr: 'Charani Khasarov' },
  'Эдильсултанов Ӏабаз': { en: 'Edilsultanov Abaz', fr: 'Edilsoultanov Abaz' },
  'Юсуп Яралиев': { en: 'Yusup Yaraliyev', fr: 'Youssoup Yaraliev' },
  'Ясаев Мохьмад': { en: 'Yasayev Mokhmad', fr: 'Yassayev Mokhmad' },
  'Яшуркаев Султан': { en: 'Yashurkayev Sultan', fr: 'Yachourkayev Soultan' },
  'Ӏабдул-Хьамид Хатуев': { en: 'Abdul-Khamid Khatuyev', fr: 'Abdoul-Khamid Khatouev' },
  'Ӏаьрби Мамакаев': { en: 'Arbi Mamakayev', fr: 'Arbi Mamakayev' },
};

const LATIN_LANGUAGES = ['en', 'fr'];

/** Cyrillic letters that count as vowels for the "е → ye" rule. */
const CYRILLIC_VOWELS = 'аеёиоуыэюяАЕЁИОУЫЭЮЯ';

/**
 * Letter-by-letter fallback rules, used for authors that are not yet in
 * AUTHOR_NAMES. `'ə'` marks a letter that should be dropped.
 */
const EN_RULES = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'zh',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'kh',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'shch',
  ъ: 'ə',
  ы: 'y',
  ь: 'ə',
  э: 'e',
  ю: 'yu',
  я: 'ya',
  Ӏ: '’',
};

const FR_RULES = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'j',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'ou',
  ф: 'f',
  х: 'kh',
  ц: 'ts',
  ч: 'tch',
  ш: 'ch',
  щ: 'chtch',
  ъ: 'ə',
  ы: 'y',
  ь: 'ə',
  э: 'e',
  ю: 'you',
  я: 'ya',
  Ӏ: '’',
};

function getRules(language) {
  return language === 'fr' ? FR_RULES : EN_RULES;
}

/**
 * Fallback transliteration for author names not present in AUTHOR_NAMES.
 * Keeps the same principles as the reviewed table:
 *   - "е" after a vowel becomes "ye"/"yev" (e.g. "Гешаев" → "Geshayev"),
 *   - "у" stays "u" in English and becomes "ou" in French ("Муса" →
 *     "Musa" / "Moussa"),
 *   - "ш" is "sh" in English and "ch" in French ("Гешаев" → "Geshayev" /
 *     "Gechayev").
 */
function transliterate(author, language) {
  const rules = getRules(language);
  const chars = Array.from(author);
  let result = '';
  let previous = '';

  for (let i = 0; i < chars.length; i += 1) {
    const char = chars[i];
    const lower = char.toLowerCase();
    const rule = rules[lower];

    if (!rule) {
      result += char;
      previous = char;
      continue;
    }

    if (rule === 'ə') {
      previous = char;
      continue;
    }

    // In English, "е" after a vowel is pronounced as a "y" glide
    // ("Гешаев" → "Geshayev", "Докаев" → "Dokayev").
    let mapped = rule;
    if (language === 'en' && char === 'е' && previous && CYRILLIC_VOWELS.includes(previous)) {
      mapped = 'ye';
    }

    // French keeps the hard "s" sound by doubling "s" between vowels
    // ("Муса" → "Moussa", "Раиса" → "Raissa"), but not before a
    // consonant ("Насруди" → "Nasrudi").
    const next = chars[i + 1] || '';
    if (
      language === 'fr' &&
      char === 'с' &&
      previous &&
      CYRILLIC_VOWELS.includes(previous) &&
      CYRILLIC_VOWELS.includes(next)
    ) {
      mapped = 'ss';
    }

    // Preserve the case of the source letter.
    const isUppercase = char === char.toUpperCase() && char !== char.toLowerCase();
    result += isUppercase ? mapped.charAt(0).toUpperCase() + mapped.slice(1) : mapped;
    previous = char;
  }

  return result;
}

/**
 * Returns the author name rendered for the given interface language.
 * Collective/folk labels ("Халкъан", "Anonyme tchétchène") are translated
 * semantically instead of being transliterated as personal names.
 * Named authors keep Cyrillic for Chechen ("ce") and Russian ("ru") and use
 * the reviewed Latin transcription for English ("en") and French ("fr").
 */
export function getAuthorName(author, language) {
  if (!author) return author;

  const nonAuthor = NON_AUTHOR_LABELS[author];
  if (nonAuthor) {
    return nonAuthor[language] || nonAuthor.en || author;
  }

  if (!LATIN_LANGUAGES.includes(language)) return author;

  const reviewed = AUTHOR_NAMES[author]?.[language];
  return reviewed || transliterate(author, language);
}

/**
 * Convenience helper for work objects (they store the author as a plain
 * string in `author`).
 */
export function getWorkAuthor(work, language) {
  return getAuthorName(work?.author, language);
}

/** True when `author` represents a real person rather than a folk/anonymous label. */
export function isNamedAuthor(author) {
  return Boolean(author) && !NON_AUTHOR_LABELS[author];
}

/** True when `author` has a reviewed EN/FR transcription in AUTHOR_NAMES. */
export function hasReviewedAuthorName(author) {
  return Boolean(AUTHOR_NAMES[author]?.en && AUTHOR_NAMES[author]?.fr);
}

/** True when the given language renders author names in Latin script. */
export function isAuthorLatinLanguage(language) {
  return LATIN_LANGUAGES.includes(language);
}
