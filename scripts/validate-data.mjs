#!/usr/bin/env node
/**
 * validate-data.mjs — garde-fou P0, 100% lecture seule.
 *
 * Vérifie la cohérence entre :
 *   src/data/poems.json + songs.json + prose.json  (source de vérité)
 *   src/data/index.json                            (catalogue léger)
 *
 * Usage:
 *   node scripts/validate-data.mjs        -> exit 0 si OK, 1 sinon
 *   npm run validate-data
 *
 * Ne modifie AUCUN fichier.
 */
import { LANGUAGES as LANGS, WORK_FILES } from '../src/catalogConfig.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { indexDifferences, isCalendarDate } from './catalog-index.mjs';
import { isSafeAuthorSegment, isSafeHttpUrl, isValidWorkId } from '../src/utils/urlValidation.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../src/data');
const SOURCE_TYPES = Object.fromEntries(
  Object.entries(WORK_FILES).map(([type, file]) => [file, type])
);

let errors = [];
let warnings = [];

function load(name) {
  const raw = readFileSync(path.join(DATA_DIR, name), 'utf-8');
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) {
    errors.push(`${name}: la racine doit être un tableau JSON`);
    return [];
  }
  return data;
}

function isPresent(v) {
  return typeof v === 'string' ? v.trim().length > 0 : v !== null && v !== undefined;
}

function checkFullFile(name, works, seenIds) {
  works.forEach((w, i) => {
    const where = `${name}[${i}] (id=${w?.id ?? '?'})`;
    if (!w || typeof w !== 'object' || Array.isArray(w)) {
      errors.push(`${where}: une œuvre doit être un objet`);
      return;
    }
    if (!w.id || typeof w.id !== 'string') errors.push(`${where}: "id" manquant ou non-string`);
    else {
      if (!isValidWorkId(w.id)) {
        errors.push(`${where}: "id" invalide "${w.id}" (attendu /^[a-z0-9-]+$/)`);
      }
      if (seenIds.has(w.id)) errors.push(`${where}: id dupliqué "${w.id}"`);
      seenIds.set(w.id, name);
    }
    if (w.type !== SOURCE_TYPES[name])
      errors.push(
        `${where}: "type" attendu ${SOURCE_TYPES[name]}, reçu (${JSON.stringify(w.type)})`
      );
    if (!w.author || typeof w.author !== 'string') errors.push(`${where}: "author" manquant`);
    else if (!isSafeAuthorSegment(w.author)) {
      errors.push(`${where}: "author" invalide pour URL/chemin (${JSON.stringify(w.author)})`);
    }
    for (const f of ['title', 'text', 'text_preview']) {
      if (!w[f] || typeof w[f] !== 'object' || Array.isArray(w[f])) {
        errors.push(`${where}: "${f}" manquant ou non-objet`);
        continue;
      }
      for (const lang of Object.keys(w[f])) {
        if (w[f][lang] !== null && typeof w[f][lang] !== 'string')
          errors.push(`${where}: "${f}.${lang}" doit être une chaîne ou null`);
        if (!LANGS.includes(lang))
          warnings.push(`${where}: "${f}" a une clé de langue inattendue "${lang}"`);
      }
      // Garde-fou palotchka/lookalikes : une lettre latine collée à du
      // cyrillique dans un champ `ce` est presque toujours une coquille
      // (I→Ӏ, e→е, o→о, p→р…). Les chiffres romains et SMS isolés passent.
      if (typeof w[f]?.ce === 'string') {
        const mixed = w[f].ce.match(/[A-Za-z][\u0400-\u04FFӀ]|[\u0400-\u04FFӀ][A-Za-z]/);
        if (mixed)
          warnings.push(
            `${where}: "${f}.ce" mélange latin/cyrillique (${JSON.stringify(mixed[0])}) — coquille probable`
          );
      }
    }
    const hasText = LANGS.some((l) => isPresent(w.text?.[l]));
    if (!hasText) errors.push(`${where}: aucun texte plein dans aucune langue`);
    const hasPreview = LANGS.some((l) => isPresent(w.text_preview?.[l]));
    if (!hasPreview) warnings.push(`${where}: aucun text_preview (la carte sera vide)`);
    if (!Array.isArray(w.tags) || w.tags.some((tag) => typeof tag !== 'string' || !tag.trim()))
      errors.push(`${where}: "tags" doit être un tableau de chaînes non vides`);
    if (w.date_added != null && !isCalendarDate(w.date_added)) {
      errors.push(`${where}: "date_added" doit être YYYY-MM-DD (${JSON.stringify(w.date_added)})`);
    }
    if (w.external_links !== undefined) {
      if (!Array.isArray(w.external_links))
        errors.push(`${where}: "external_links" doit être un tableau`);
      else {
        w.external_links.forEach((l, j) => {
          if (
            !l ||
            typeof l !== 'object' ||
            Array.isArray(l) ||
            (l.label !== undefined && typeof l.label !== 'string')
          ) {
            errors.push(
              `${where}: external_links[${j}] doit être un objet avec URL et libellé facultatif`
            );
            return;
          }
          if (!isSafeHttpUrl(l?.url)) {
            errors.push(
              `${where}: external_links[${j}].url invalide (http/https requis: ${JSON.stringify(l?.url)})`
            );
          } else if (/placeholder|example\.com|xxx/i.test(l.url)) {
            errors.push(`${where}: external_links[${j}].url est un placeholder (${l.url})`);
          }
        });
      }
    }
  });
}

const poems = load('poems.json');
const songs = load('songs.json');
const prose = load('prose.json');
const sourcesOnly = process.argv.includes('--sources-only');
const index = sourcesOnly ? [] : load('index.json');

const seenIds = new Map();
checkFullFile('poems.json', poems, seenIds);
checkFullFile('songs.json', songs, seenIds);
checkFullFile('prose.json', prose, seenIds);

const fullWorks = [...poems, ...songs, ...prose].filter(Boolean);
const fullById = new Map(fullWorks.map((w) => [w.id, w]));
if (!sourcesOnly && !errors.length) errors.push(...indexDifferences(fullWorks, index));

// --- Couverture ---
const cov = Object.fromEntries(LANGS.map((l) => [l, 0]));
for (const w of fullById.values()) {
  for (const l of LANGS) if (isPresent(w.text?.[l])) cov[l] += 1;
}

console.log(
  `full: poems=${poems.length} songs=${songs.length} prose=${prose.length} total=${fullById.size}`
);
if (!sourcesOnly) console.log(`index: ${index.length}`);
console.log(`couverture texte plein: ${LANGS.map((l) => `${l}=${cov[l]}`).join(' ')}`);

if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} avertissement(s):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.log(`\n❌ ${errors.length} erreur(s):`);
  for (const e of errors) console.log(`  - ${e}`);
  process.exit(1);
}
console.log('\n✅ données cohérentes');
