import { describe, expect, it } from 'vitest';
import poems from './poems.json';
import songs from './songs.json';
import prose from './prose.json';
import index from './index.json';

// Lot du 30 décembre 2026 : 92 poèmes + 6 chants folkloriques (Орга, Джамбеков 1991).
// Textes bruts conservés dans sources-brutes/2026-12-30.json (constructeur :
// sources-brutes/construire-2026-12-30.py). Rapport : docs/ajout-poemes-chants-2026-12-30.md
// NB : pas de contrôle d'unicité du premier vers (contrairement au lot du
// 22 décembre) — collisions d'incipit documentées dans le rapport : parties
// numérotées (« 1 » chez Керла луо / Безаман кехат), sous-titres d'épigrammes
// (« БӀаьсте кхечи… » de Гацаев, variante de gatsaev-iuyre, a été écartée : cf. rapport).
const ids = [
  'suleymanov-yusup-ozdalla',
  'suleymanov-yusup-vedanan-giap',
  'suleymanov-yusup-oylaniyn-khettarsh',
  'suleymanov-yusup-daymakhke',
  'suleymanov-yusup-as-tsunna-nek-lur-bu',
  'suleymanov-yusup-akhke',
  'suleymanov-yusup-dosh',
  'suleymanov-yusup-tiynallekh-oylanash-2',
  'khasarov-sharani-elpasha-levar',
  'khasarov-sharani-beshah',
  'khasarov-sharani-akhka',
  'suleymanov-yusup-tiynallekh-oylanash',
  'khasarov-sharani-tappa-tapar',
  'khasarov-sharani-khal',
  'khasarov-sharani-zhima-kkhor',
  'khasarov-sharani-bieste',
  'khasarov-sharani-chekhka-vadar',
  'khasarov-sharani-dittan-kamel',
  'yusupov-ilman-kho-vina-de',
  'gatsaev-yishiga',
  'gatsaev-alakha-degasta',
  'gatsaev-ush-vayna-tsa-lattta',
  'gatsaev-khiila-nokhchiyn-kant',
  'gadaev-muma-vezharshka',
  'gadaev-keglush-stigal-elkhakhara',
  'gadaev-bodanakh-etta-yu-buysa',
  'gadaev-markazhan-mur',
  'gadaev-t-e',
  'gadaev-genara-kekhat',
  'gadaev-b-te',
  'gadaev-shi-laam',
  'gadaev-khegar',
  'rashidov-sayn-degan-korgeneh-khulyna-kho',
  'gaitukaeva-barkalla-khuna',
  'gaitukaeva-so-kkhorush-lelashakh',
  'gaitukaeva-so-tsa-tesha',
  'gaitukaeva-malkh-sikhikkhina',
  'arsanukaev-nenan-doa',
  'akhmatova-kho-soga-khezhalakh',
  'gadaev-veshega',
  'gadaev-ortsara-giov',
  'gadaev-daymakhke-satissar',
  'khasarov-sharani-latte',
  'yaraliev-yusup-chachchar-shovda',
  'yaraliev-yusup-ianan-malkh',
  'yaraliev-yusup-dakharan-khi',
  'yaraliev-yusup-illi-du-nur-du-i',
  'yaraliev-yusup-san-korakh',
  'yaraliev-yusup-as-dinchou-a-dan-dezachou-a',
  'yaraliev-yusup-nekhan-amal',
  'yaraliev-yusup-darts',
  'yaraliev-yusup-alaza-disinar',
  'yaraliev-yusup-dakharan-elpash',
  'yaraliev-yusup-kad',
  'yaraliev-yusup-sedarchiy-buiysanna',
  'khasarov-sharani-khabar',
  'khasarov-sharani-volla',
  'khasarov-sharani-tsa-dina-zulmash',
  'khasarov-sharani-jaiunan-bezam',
  'khasarov-sharani-shirdella-tulgash',
  'khasarov-sharani-khqollam',
  'khasarov-sharani-marsha-oyla',
  'khasarov-sharani-lamnashka',
  'khasarov-sharani-nuskal-ballada',
  'khasarov-sharani-guyre',
  'yusupov-ibragim-kerla-luo',
  'yusupov-ibragim-mel-atta-khollalo-illi',
  'yusupov-ibragim-nitskh-khilarkh-iarshashka-diyla',
  'yusupov-ibragim-genakh-gin-daymekhkan-dekhnash',
  'yusupov-ibragim-khasha-chuvan-nei',
  'yusupov-ibragim-darts-dalarkh',
  'yusupov-ibragim-tsomgash-khulu-dittash',
  'yusupov-ibragim-doga-iena',
  'yusupov-ibragim-malarchin-makh',
  'yusupov-ibragim-khan-degan-yiysarekh',
  'yusupov-ibragim-vorkhi-ber',
  'yusupov-ibragim-tskhabolchu-naqqostashka',
  'khasarov-sharani-khonke-dakhar',
  'khasarov-sharani-stigla-gala',
  'khasarov-sharani-yukha-a',
  'yusupov-ibragim-dukha-luiysh-volchunga',
  'yusupov-ibragim-dika-a-von-a',
  'yusupov-ibragim-bezaman-kekhat',
  'yusupov-ibragim-sikhallekh-ditsdina-vesetash',
  'aliev-gapur-deno-dentsa',
  'aliev-gapur-khala-a-atta-a',
  'yandarbiev-ka-yagosh',
  'akhmatova-raisa-khuur-dats-khollamo',
  'gaitukaeva-bana-tesha-so',
  'yusupov-ilman-duenenan-giovgianan',
  'yusupov-ilman-yazdarche',
  'yusupov-ilman-lustachu-dogano',
  'folk-satiran-eshar-dog-dakha-tsa-dezara',
  'folk-satiran-eshar-tskha-she-kuyina-maig',
  'folk-satiran-eshar-mushal-dekha-chimchargia',
  'folk-satiran-eshar-khin-ma-voellakh-thoga',
  'folk-khelkharan-eshar-luurig-khulda-gatana',
  'folk-khelkharan-eshar-tokhal-kuygash',
];
const works = [...poems, ...songs, ...prose];
const normalize = (text) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

const lotTexts = works.map((work) => ({
  id: work.id,
  texts: Object.values(work.text)
    .filter((value) => typeof value === 'string')
    .map((value) => normalize(value)),
}));

describe('ajouts du 30 décembre 2026', () => {
  it.each(ids)('%s : texte sourcé, aperçu fidèle et palotchka canonique', (id) => {
    const matches = works.filter((work) => work.id === id);
    expect(matches).toHaveLength(1);
    const work = matches[0];
    const text = work.text.ce;
    expect(work.date_added).toBe('2026-12-30');
    expect(work.external_links[0].url).toMatch(/^https:\/\//);
    const preview = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 2)
      .join(' / ');
    expect(work.text_preview.ce).toBe(preview.length > 160 ? `${preview.slice(0, 157)}…` : preview);
    for (const value of [work.title.ce, text, work.text_preview.ce]) {
      expect(value).not.toMatch(/ӏ|[I1l|\u0406\u0456][\u0400-\u052f]|[\u0400-\u052f][I1l|]/u);
    }
    expect(index.filter((item) => item.id === id)).toHaveLength(1);
    const fullText = normalize(text);
    for (const other of lotTexts.filter((item) => item.id !== id)) {
      for (const full of other.texts) {
        expect(full).not.toBe(fullText);
      }
    }
  });

  it('contient 98 œuvres : 92 poèmes et 6 chants', () => {
    expect(new Set(ids).size).toBe(98);
    expect(poems.filter((work) => ids.includes(work.id))).toHaveLength(92);
    expect(songs.filter((work) => ids.includes(work.id))).toHaveLength(6);
  });
});
