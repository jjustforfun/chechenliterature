# Нохчийн дош (Noxçiyn Doş) — Chechen Literature Portal

Современный веб-портал для публикации чеченской поэзии (байташ), героических песен (иллеш) и прозы.
Доступен на 4 языках: чеченский, русский, английский, французский.

**Сайт:** <https://noxchiindosh.vercel.app/>

## Технологии

- React 18 + Vite
- React Router (клиентский роутинг)
- Fuse.js (fuzzy-поиск)
- CSS Custom Properties (тёмная/светлая тема)
- Локальные шрифты Inter + Noto Serif (woff2, без внешних CDN)

## Développement

Utilisez Node.js 24 LTS (version dans `.nvmrc`). Python 3 sert au contrôle éditorial.

```bash
npm ci
npm run dev
```

Откройте http://localhost:5173

## Сборка для продакшена

```bash
npm run build
npm run preview
```

## Contrôles qualité

```bash
npm run check:index      # Schéma des œuvres et index dérivé, en lecture seule
npm run check            # Validation des données, lint et tests Vitest
npm run format:check
python3 -B -m unittest discover -s scripts -p 'test_*.py'
python3 scripts/verify_data.py       # Diagnostic éditorial strict
python3 scripts/verify_data.py --ci  # Contrôle appliqué dans GitHub Actions
npm run build
npm run check:seo
npm exec -- playwright install chromium
npm run test:e2e
```

La CI exécute ces vérifications à chaque pull request et à chaque push sur `main`, avec le mode Python `--ci`.
Le diagnostic strict renvoie actuellement le code 1 pour [trois passages en relecture](docs/relecture-mokhmad-mamakaev.md).
En CI, ces trois occurrences précises produisent des avertissements. Toute autre erreur du contrôle reste bloquante.
Le build et la suite Playwright se lancent séparément. Relancez le build après une modification avant de lancer Playwright.
La procédure de reconstruction, de diagnostic et de restauration figure dans le [guide de maintenance](docs/maintenance.md).

## Как добавить новое произведение

> **AI agents / вкладчики, добавляющие новые произведения :** lisez d'abord
> [`docs/prompt-recherche-oeuvres.md`](docs/prompt-recherche-oeuvres.md) (prompt général :
> sources, conventions, checklist, où chercher) et [`docs/prompt-palotchka.md`](docs/prompt-palotchka.md)
> (normalisation du palotchka). Chaque ajout doit laisser un rapport `docs/ajout-*.md`.

1. Откройте файл `src/data/poems.json` (или `songs.json` / `prose.json`)
2. Добавьте новый объект по образцу существующих:

```json
{
  "id": "unique-slug",
  "type": "poem",
  "title": { "ce": "ЦӀе", "ru": "Название", "en": null, "fr": null },
  "author": "Имя автора",
  "author_years": "1930–2012",
  "year_written": null,
  "tags": ["тег1", "тег2"],
  "text": { "ce": "Текст стиха...", "ru": null, "en": null, "fr": null },
  "text_preview": { "ce": "Первые 2 строки..." },
  "external_links": [],
  "source": "Источник",
  "date_added": "2026-08-03"
}
```

3. Vérifiez les changements prévus, régénérez le catalogue puis validez les données.

```bash
npm run generate-index -- --dry-run
npm run generate-index
npm run validate-data
```

> `src/data/index.json` n'est plus édité à la main : il est généré depuis
> `poems.json` / `songs.json` / `prose.json` (ordre existant conservé, nouvelles
> œuvres ajoutées à la fin). `npm run build` lance aussi `validate-data`.
> Si la simulation signale des fiches orphelines, vérifiez les sources avant de continuer.
> La régénération retire ces fiches de l’index sans les archiver automatiquement.

## Author name transliteration (EN / FR)

Author names are stored in Chechen Cyrillic (`"author"`), because that is the
canonical spelling of the archive. When the interface language is English or
French, the UI renders them in Latin script so they can be read and
pronounced:

| Чеченский (data) | English             | Français             |
| ---------------- | ------------------- | -------------------- |
| Муса Гешаев      | Musa Geshayev       | Moussa Gechayev      |
| Раиса Ахматова   | Raisa Akhmatova     | Raissa Akhmatova     |
| Шайхи Арсанукаев | Shaikhi Arsanukayev | Chaikhi Arsanoukayev |

The reviewed transcriptions live in `src/utils/authorName.js`
(`AUTHOR_NAMES`, keyed by the Cyrillic name). Every new author must be added
there; until then, a fallback transliteration (same rules: `у → u/ou`,
`ш → sh/ch`, `ч → ch/tch`, `е` after a vowel → `yev` glide, etc.) is applied
automatically. Chechen and Russian keep the original Cyrillic name.

Search and author sorting also use these Latin forms when the interface is in
English or French (`author_en` / `author_fr` derived in `src/data/catalog.js`).

## Как добавить перевод

1. Найдите произведение в JSON-файле
2. Заполните `null`-поля нужного языка в полях `title`, `text`, `text_preview`:

```json
"title": { "ce": "Нана", "ru": "Мать", "en": "Mother", "fr": "Mère" }
```

## Как добавить новый язык интерфейса

1. Создайте файл `src/locales/xx.json` (скопируйте `en.json` как шаблон)
2. Переведите все строки
3. Добавьте код языка в массив `LANGUAGES` в `src/catalogConfig.js`
4. Импортируйте файл в `src/hooks/useTranslation.js`
5. Добавьте флаг в `src/assets/flags/` и обновите `LanguageSwitcher.jsx`

## Hébergement

Le site utilise Vercel avec les règles de `vercel.json`.
Un autre hébergeur doit servir les pages pré-rendues en accès direct, proposer un
repli pour les routes de l’application et appliquer les en-têtes HTTP appropriés.
Pour un déploiement sous un sous-répertoire, validez également les chemins du
routeur et des ressources statiques.

## Sitemap et SEO

- `package.json` (`homepage`) fournit le domaine par défaut aux scripts et à
  l’application. Les fichiers sources `robots.txt` et `llms.txt` mentionnent
  aussi le domaine public. Mettez ces mentions à jour lors d’un changement de domaine.
  `VITE_SITE_URL=https://example.com npm run build` permet un build de test cohérent.
  Exécutez le contrôle SEO avec la même valeur de `VITE_SITE_URL`.
- Chaque page définit son `document.title` (`src/utils/pageMeta.js`) : œuvre —
  auteur — site, section — site, 404 — site.
- `public/robots.txt` est committé et annonce l'URL absolue du sitemap.
- `public/sitemap.xml` est **généré** (git-ignoré), jamais committé.
  `npm run build` le régénère à chaque build, donc à chaque déploiement : les
  nouvelles œuvres y entrent sans action manuelle (URLs : `/`, `/authors`,
  `/category/*`, `/author/*`, `/poem|song|prose/:id`).

Pour le générer à la main, ou pour un autre domaine :

```bash
npm run generate-sitemap                                    # adresse de package.json
npm run generate-sitemap -- --site-url=https://example.com  # autre domaine
```

## Pages et fonctionnalités (P3)

- **Page auteur** `/author/:slug` (slug = nom cyrillique encodé) : toutes les
  œuvres d'un auteur, avec recherche et pagination. Liée depuis le nom
  d'auteur de chaque page d'œuvre.
- **Partage** sur chaque œuvre : Web Share API sur mobile, copie du lien dans
  le presse-papiers sur desktop.
- **Liens externes** : liste classique sur chaque page d'œuvre (le lecteur
  vidéo YouTube a été retiré — sujet clos, voir historique git). Les URLs
  `placeholder` restent rejetées par `npm run validate-data`.
- **Impression** : `@media print` dans `globals.css` (texte seul, sans
  navigation ni widgets).

## Лицензия

MIT
