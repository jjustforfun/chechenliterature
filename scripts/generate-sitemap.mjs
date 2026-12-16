#!/usr/bin/env node
/**
 * generate-sitemap.mjs — génère public/sitemap.xml depuis les données.
 *
 * Usage:
 *   npm run generate-sitemap
 *   npm run generate-sitemap -- --site-url=https://example.com
 *
 * Lancé par `npm run build` : le sitemap est régénéré à chaque déploiement.
 *
 * L'adresse du site est lue dans package.json ("homepage"), seul endroit où
 * elle est déclarée pour les scripts. --site-url vise ponctuellement un autre
 * domaine (Vercel : Project Settings → Domains).
 */
import { WORK_TYPES } from '../src/catalogConfig.js';
import { buildCanonicalUrl } from '../src/utils/pageMeta.js';
import { resolveSiteUrl } from './site-url.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'src/data');

const siteUrl = resolveSiteUrl();

const load = (name) => JSON.parse(readFileSync(path.join(DATA_DIR, name), 'utf-8'));
const full = [...load('poems.json'), ...load('songs.json'), ...load('prose.json')];
const urls = [
  '/',
  '/authors',
  ...WORK_TYPES.map((type) => `/category/${type}`),
  ...[...new Set(full.map((work) => work.author))].map(
    (author) => `/author/${encodeURIComponent(author)}`
  ),
  ...full.map((work) => `/${work.type}/${work.id}`),
].map((route) => buildCanonicalUrl(route, siteUrl));

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n') +
  `\n</urlset>\n`;

writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), xml, 'utf-8');
console.log(`✅ sitemap.xml généré : ${urls.length} URLs (${siteUrl})`);
