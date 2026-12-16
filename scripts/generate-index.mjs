#!/usr/bin/env node
/**
 * generate-index.mjs — reconstruit src/data/index.json depuis la source unique :
 *   poems.json + songs.json + prose.json
 *
 * Garanties "ne casse rien" :
 *   - conserve l'ordre actuel d'index.json pour les ids existants
 *   - ajoute à la FIN les œuvres du full absentes de l'index (ordre des fichiers full)
 *   - supprime de l'index les ids sans full (orphelins) — ils doivent d'abord
 *     être archivés dans pending-restore.json (voir --dry-run pour auditer)
 *   - resynchronise title/author/tags/text_preview/available_languages/date_added
 *     depuis le full (normalise à 8 clés ; available_languages rend l'index
 *     autosuffisant pour le filtrage par langue, sans charger les textes)
 *
 * Usage:
 *   node scripts/generate-index.mjs --dry-run   -> audit sans écrire
 *   node scripts/generate-index.mjs             -> écrit index.json
 *   npm run generate-index
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { indexDifferences, toIndexEntry } from './catalog-index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../src/data');
// Validate source records before deriving or writing the index.
execFileSync(process.execPath, [path.join(__dirname, 'validate-data.mjs'), '--sources-only'], {
  stdio: 'inherit',
});
const DRY_RUN = process.argv.includes('--dry-run');

function load(name) {
  return JSON.parse(readFileSync(path.join(DATA_DIR, name), 'utf-8'));
}

const poems = load('poems.json');
const songs = load('songs.json');
const prose = load('prose.json');
const currentIndex = load('index.json');

const fullById = new Map([...poems, ...songs, ...prose].map((w) => [w.id, w]));
const indexById = new Map(currentIndex.map((w) => [w?.id, w]));
if (currentIndex.some((entry) => !entry?.id) || indexById.size !== currentIndex.length) {
  throw new Error('Index existant invalide. Examiner les identifiants avant de le régénérer.');
}

const orphans = currentIndex.filter((w) => !fullById.has(w.id));
const missing = [...fullById.values()].filter((w) => !indexById.has(w.id));

// Ordre stable : ordre actuel de l'index (sans orphelins), puis nouveaux à la fin.
const next = [];
for (const entry of currentIndex) {
  const full = fullById.get(entry.id);
  if (full) next.push(toIndexEntry(full));
}
for (const full of [...poems, ...songs, ...prose]) {
  if (!indexById.has(full.id)) next.push(toIndexEntry(full));
}

console.log(
  `full total: ${fullById.size} | index actuel: ${currentIndex.length} | prochain: ${next.length}`
);
console.log(
  `orphelins (retirés de l'index): ${orphans.length}${orphans.length ? ' -> ' + orphans.map((w) => w.id).join(', ') : ''}`
);
console.log(
  `manquants (ajoutés à l'index): ${missing.length}${missing.length ? ' -> ' + missing.map((w) => w.id).join(', ') : ''}`
);

const differences = indexDifferences([...fullById.values()], currentIndex);
for (const difference of differences) console.log(difference);
if (DRY_RUN) {
  console.log('(dry-run: index.json non modifié)');
  process.exit(0);
}

writeFileSync(path.join(DATA_DIR, 'index.json'), JSON.stringify(next, null, 2) + '\n', 'utf-8');
console.log('✅ index.json régénéré');
