import { expect, it } from 'vitest';
import { checkPage } from './seo-checks.mjs';

const canonical = 'https://example.test/poem/example';
const schema = { '@context': 'https://schema.org', '@type': 'CreativeWork', url: canonical };
const work = { text: { fr: 'Un vers\nUn autre\n\nUne strophe' } };
const html = `<title>Test</title><link rel="canonical" href="${canonical}">
<meta name="description" content="Test">
<script type="application/ld+json">${JSON.stringify([schema])}</script>
<h1>Test</h1><section lang="fr" data-lang="fr"><p>Un vers<br>Un autre</p><p>Une strophe</p></section>`;

it('conserve les vers et les strophes avec la bonne langue', () => {
  expect(checkPage(html, canonical, work)).toEqual([]);
});

it.each([
  ['canonique', `href="${canonical}"`, 'href="https://example.test/other"', 'canonique incorrecte'],
  ['texte', 'Un vers', '', 'texte fr différent'],
  ['vers', '<br>', ' ', 'texte fr différent'],
  ['strophe', '</p><p>', '<br>', 'texte fr différent'],
  ['langue', 'lang="fr"', 'lang="ce"', 'langue fr incorrecte'],
  ['JSON-LD vide', JSON.stringify([schema]), '{}', 'JSON-LD incomplet ou URL incorrecte'],
  [
    'URL JSON-LD',
    JSON.stringify([schema]),
    JSON.stringify({ ...schema, url: '/' }),
    'JSON-LD incomplet ou URL incorrecte',
  ],
])('détecte une erreur de %s', (_, before, after, error) => {
  expect(checkPage(html.replace(before, after), canonical, work)).toContain(error);
});
