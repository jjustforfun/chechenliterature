import { describe, expect, it } from 'vitest';
import poems from './poems.json';
import songs from './songs.json';
import prose from './prose.json';
import index from './index.json';

const ids = [
  'khasarov-sharani-nana-mokhk',
  'khasarov-sharani-yovkho',
  'khasarov-sharani-shun-marzo-yotsush',
  'khasarov-sharani-kiant',
  'khasarov-sharani-dakhar',
  'khasarov-sharani-duenenan-bala',
  'khasarov-sharani-so-khillera-gialatvaella',
  'khasarov-sharani-zaza-khilla-vaga-vollu',
  'khasarov-sharani-biaste-yolush',
  'khasarov-sharani-so-zhima-duene-du',
  'khasarov-sharani-beralla',
  'khasarov-sharani-sayn-denoshka',
  'khasarov-sharani-suyrenan-illi',
  'suleymanov-yusup-dekkhar',
  'suleymanov-yusup-shen-duekha-vekhachuenga',
  'suleymanov-yusup-shovdanan-dozallash',
  'suleymanov-yusup-tiulgan-diytsar',
  'suleymanov-yusup-dage',
  'suleymanov-yusup-koelame',
  'khasarov-sharani-dakhare',
  'khasarov-sharani-dakharo-dika-skhalush',
  'khasarov-sharani-duene-duene-dolchu-khenakh',
  'khasarov-sharani-kuezga',
  'khasarov-sharani-khazakhetar',
  'khasarov-sharani-gialat',
  'khasarov-sharani-duene-dukhush',
  'khasarov-sharani-ma-dakkhiy-khili-vay',
  'khasarov-sharani-ircha-illi',
  'khasarov-sharani-so',
  'khasarov-sharani-dika-dosh',
  'khasarov-sharani-tskha-yovkho',
  'gatsaev-konakhashka',
  'gatsaev-butt-diatiyna',
  'gatsaev-nenera-kekhat',
  'gatsaev-tskhaa-velosh-yogiu-kho',
  'gatsaev-iuyre',
  'gatsaev-kho-khene-diavakha',
  'gatsaev-kho-san-merza-nana',
  'gatsaev-stogalla',
  'gatsaev-khaza-khuelu',
  'nazhaev-kiayn-khasha',
  'ayskhanov-shamsuddin-orga',
  'folk-bezaman-eshar-04-uyre-khaza-yogu-alcha',
  'folk-bezaman-eshar-05-khu-khazchu-suyreno-ma',
  'folk-bezaman-eshar-12-uyre-yogu-kho-gan',
  'folk-bezaman-eshar-14-battalush-bu-san-kiyra',
  'folk-bezaman-eshar-15-vezachunga',
  'folk-bezaman-eshar-18-skhakheta-malkh-skhakhetale',
  'folk-bezaman-eshar-19-soga-khan-yisha-khila',
  'folk-bezaman-eshar-20-khu-suyreno-oyla-yoytu',
  'folk-bezaman-eshar-21-kho-san-khir-vats',
  'folk-bezaman-eshar-22-sikha-ma-lokha-shiyla',
  'folk-bezaman-eshar-23-tskha-dasho-chug-yariy',
  'folk-bezaman-eshar-24-suna-tskha-khuma-khezna',
  'folk-bezaman-eshar-25-san-korni-daynera-mama',
  'folk-bezaman-eshar-26-busa-batte-tsa-khozhuytu',
  'folk-bezaman-eshar-27-sakhulu-seda-serlabuylu',
  'folk-bezaman-eshar-28-khan-nakhana-nus-ezar',
  'folk-bezaman-eshar-30-stiglakhula-kema-dodu',
  'folk-bezaman-eshar-31-doga-dogu-latto-khuda',
  'folk-bezaman-eshar-33-dagtsa-nina-chago-yara',
  'folk-bezaman-eshar-34-va-korni-yuyr-yu',
  'folk-bezaman-eshar-35-akh-kho-belkhe-vogu',
  'folk-bezaman-eshar-36-batto-m-tsa-bokhiy',
  'folk-bezaman-eshar-37-siyna-stigal-ma-seneli',
  'folk-ier-dakharan-eshar-03-suyre-yokho-vollariy-kho',
  'folk-ier-dakharan-eshar-04-malkh-skhakhetash-dune-du',
  'folk-ier-dakharan-eshar-05-ga-doyna-ben-bokhniy',
  'folk-ier-dakharan-eshar-06-tskha-bovkha-mokh-belira',
  'folk-ier-dakharan-eshar-10-khu-uyrenakh-ka-ma',
  'folk-ier-dakharan-eshar-12-yikhkina-yuk-tsa-yasti',
  'folk-ier-dakharan-eshar-14-vay-so-khun-dina',
  'folk-ier-dakharan-eshar-17-doga-dogush-lattakh-yulush',
  'folk-ier-dakharan-eshar-18-i-lekhi-lamanash',
  'folk-ier-dakharan-eshar-19-bukhara-zuda-ortsakhyala',
  'folk-ier-dakharan-eshar-20-mare-yakha-dogkhillachu-yoa',
  'folk-ier-dakharan-eshar-21-akh-barkalla-oliy-suna',
  'folk-ier-dakharan-eshar-23-tskha-chara-khillera',
  'folk-ier-dakharan-eshar-24-kho-uyranna-khunda-yolkhu',
  'folk-ier-dakharan-eshar-25-va-dada-ma-aliysha',
  'folk-ier-dakharan-eshar-26-so-veshitsa-yolchu-khenakh',
  'folk-ier-dakharan-eshar-27-mokhazar-berdakh-maan-kur',
  'folk-ier-dakharan-eshar-28-dada-votsush-khilla-tekha',
  'folk-ier-dakharan-eshar-29-san-vasha-velakhara',
  'folk-ier-dakharan-eshar-31-vasha-vu-ma-ala',
  'folk-ier-dakharan-eshar-32-as-tskha-khuma-diytsiy',
  'folk-ier-dakharan-eshar-33-tskha-khokhu-khillera-khiyistekh',
  'folk-ier-dakharan-eshar-34-duytsush-duytsu-i-baba',
  'folk-soviet-era-11-nanas-kantana-lekhna-yish',
  'folk-soviet-era-12-suyre-khanga-khiylar-akha',
  'folk-soviet-era-13-va-siyna-bay-boliy',
  'folk-soviet-era-15-dezi-bilet-etsa-yollu',
  'folk-soviet-era-16-siyna-bay-beli-vasha',
  'folk-soviet-era-17-germana-tom-bolabelcha',
  'folk-soviet-era-20-uyre-yolkhush-eara-vayna',
  'folk-soviet-era-21-de-dine-mel-deli',
  'folk-soviet-era-26-khalagatta-nanas-vinarg',
  'folk-soviet-era-27-uyre-tkhuna-yitslur-yuy',
  'folk-soviet-era-33-siyna-stiglanash-te-khunda',
  'folk-soviet-era-36-uyranna-malkh-khetiy-tekha',
  'folk-soviet-era-37-ma-dune-dats-vay',
  'folk-soviet-era-38-lekhchu-loma-khaladuylush',
  'folk-soviet-era-39-san-yalkh-sho-khachale',
  'folk-soviet-era-40-uyranna-dolkha-kiyrara-dog',
  'folk-soviet-era-41-yo-dela-yitslur-yuy',
  'folk-soviet-era-46-shelonna-lamanash-lelkhachu-tsu',
  'folk-soviet-era-47-marsha-ayla-kazakhstan-kho',
  'folk-soviet-era-49-dagadogiy-shuna-khay-nakh',
  'folk-soviet-era-51-dabokkhuchu-kogakh-khogush',
  'folk-soviet-era-52-san-dog-dolkhu-shi',
  'folk-soviet-era-53-veshakh-yallachu-yishin-yish',
  'folk-soviet-era-60-suyranna-aravelira-kho',
  'ayskhanov-salman-guyre',
  'ayskhanov-salman-yezachu-yoie',
  'ayskhanov-salman-san-dog-du',
  'folk-soviet-era-23-chekhka-ma-go-chekhka',
  'folk-soviet-era-24-ekh-tsa-khiytira-mashen',
  'folk-soviet-era-25-kho-dayakharkh-toiy-mashen',
  'folk-soviet-era-28-uyre-yukhiyla-khan-stalin',
  'folk-soviet-era-42-yizhariyn-dog-delkhosh',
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
    .map((value) => ({ full: normalize(value), first: normalize(value.split('\n')[0]) })),
}));

describe('ajouts du 22 décembre 2026', () => {
  it.each(ids)('%s : texte sourcé, aperçu fidèle et palotchka canonique', (id) => {
    const matches = works.filter((work) => work.id === id);
    expect(matches).toHaveLength(1);
    const work = matches[0];
    const text = work.text.ce;
    expect(work.date_added).toBe('2026-12-22');
    expect(work.external_links[0].url).toMatch(/^https:\/\//);
    expect(work.text_preview.ce).toBe(text.split('\n').filter(Boolean).slice(0, 2).join(' / '));
    for (const value of [work.title.ce, text, work.text_preview.ce]) {
      expect(value).not.toMatch(/ӏ|[I1l|\u0406\u0456][\u0400-\u052f]|[\u0400-\u052f][I1l|]/u);
    }
    expect(index.filter((item) => item.id === id)).toHaveLength(1);
    const firstLine = normalize(text.split('\n')[0]);
    const fullText = normalize(text);
    for (const other of lotTexts.filter((item) => item.id !== id)) {
      for (const { full, first } of other.texts) {
        expect(full).not.toBe(fullText);
        expect(first).not.toBe(firstLine);
      }
    }
  });

  it('contient 120 œuvres : 42 poèmes et 78 chants', () => {
    expect(new Set(ids).size).toBe(120);
    expect(poems.filter((work) => ids.includes(work.id))).toHaveLength(42);
    expect(songs.filter((work) => ids.includes(work.id))).toHaveLength(78);
  });
});
