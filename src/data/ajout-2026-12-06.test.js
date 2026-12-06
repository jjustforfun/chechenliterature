import { describe, expect, it } from 'vitest';
import poems from './poems.json';
import songs from './songs.json';
import prose from './prose.json';
import index from './index.json';

const ids = [
  'ibragimov-san-kam',
  'ibragimov-dogha-doghush',
  'ibragimov-peta',
  'folk-bezaman-eshar-shovdan-yistekh',
  'folk-bezaman-eshar-kho-zhima-volu-dela',
];
const works = [...poems, ...songs, ...prose];
const normalize = (text) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

describe('ajouts du 6 décembre 2026', () => {
  it.each(ids)('%s : texte sourcé, aperçu fidèle et palotchka canonique', (id) => {
    const matches = works.filter((work) => work.id === id);
    expect(matches).toHaveLength(1);
    const work = matches[0];
    const text = work.text.ce;
    expect(work.date_added).toBe('2026-12-06');
    expect(work.external_links[0].url).toMatch(/^https:\/\//);
    expect(work.text_preview.ce).toBe(text.split('\n').slice(0, 2).join(' / '));
    for (const value of [work.title.ce, text, work.text_preview.ce]) {
      expect(value).not.toMatch(/ӏ|[I1l|][\u0400-\u052f]|[\u0400-\u052f][I1l|]/u);
    }
    expect(index.filter((item) => item.id === id)).toHaveLength(1);
    const firstLine = normalize(text.split('\n')[0]);
    const fullText = normalize(text);
    for (const other of works.filter((item) => item.id !== id)) {
      for (const otherText of Object.values(other.text)) {
        if (typeof otherText !== 'string') continue;
        expect(normalize(otherText)).not.toBe(fullText);
        expect(normalize(otherText.split('\n')[0])).not.toBe(firstLine);
      }
    }
  });
});
