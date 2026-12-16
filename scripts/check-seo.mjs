import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { WORK_FILES, WORK_TYPES } from '../src/catalogConfig.js';
import { resolveSiteUrl } from './site-url.mjs';
import { checkPage } from './seo-checks.mjs';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const siteUrl = resolveSiteUrl();
const works = Object.values(WORK_FILES).flatMap((file) =>
  JSON.parse(readFileSync(new URL(`src/data/${file}`, root), 'utf8'))
);
const indexedRoutes = new Map([
  ['/', null],
  ['/authors', null],
  ...WORK_TYPES.map((type) => [`/category/${type}`, null]),
  ...works.map((work) => [`/author/${encodeURIComponent(work.author)}`, null]),
  ...works.map((work) => [`/${work.type}/${work.id}`, work]),
]);
const sitemap = readFileSync(new URL('sitemap.xml', dist), 'utf8');
if (XMLValidator.validate(sitemap) !== true) throw new Error('sitemap.xml illisible');
const sitemapUrls =
  new XMLParser({ isArray: (name) => name === 'url' })
    .parse(sitemap)
    .urlset?.url?.map((row) => row.loc) || [];
const urls = new Set(sitemapUrls);
const expectedFiles = new Set();
const expectedUrls = new Set();
const errors = [];
if (urls.size !== sitemapUrls.length) errors.push('sitemap.xml contient des URL en double');

for (const [route, work] of indexedRoutes) {
  const file = join(decodeURIComponent(route).slice(1), 'index.html');
  const target = new URL(
    `${route.endsWith('/') ? route.slice(1) : route.slice(1) + '/'}index.html`,
    dist
  );
  const canonical = siteUrl + route;
  expectedFiles.add(file);
  expectedUrls.add(canonical);
  if (!urls.has(canonical)) errors.push(`${route} · absente du sitemap`);
  if (!existsSync(target)) {
    errors.push(`${route} · HTML absent`);
    continue;
  }
  errors.push(
    ...checkPage(readFileSync(target, 'utf8'), canonical, work).map(
      (error) => `${route} · ${error}`
    )
  );
}

for (const url of urls) {
  if (!expectedUrls.has(url)) errors.push(`${url} · URL inattendue`);
}
for (const file of globSync('**/index.html', { cwd: dist })) {
  if (!expectedFiles.has(file)) errors.push(`${file} · page inattendue`);
}
if (!existsSync(new URL('llms-full.txt', dist))) errors.push('llms-full.txt absent');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${indexedRoutes.size} routes, sitemap, HTML et textes pré-rendus vérifiés.`);
}
