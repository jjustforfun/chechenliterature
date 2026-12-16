# Plan de travail pour ChatGPT Sol — Нохчийн дош

Document du 16 décembre 2026 · Révision analysée `806319a` · Application React et Vite déployée sur Vercel

## Mission à transmettre à Sol

> Lis ce fichier en entier, puis exécute les lots P1 et P2 dans l’ordre indiqué. Commence par reproduire l’état initial. Pour chaque anomalie, établis un cas de test, corrige le comportement et vérifie le résultat. Préserve les textes, les URL publiques, les quatre langues, la lecture parallèle, les thèmes et l’apparence générale. Tiens à jour le tableau de suivi et laisse un bilan vérifiable. Si une source éditoriale ou un accès externe manque, consigne le blocage et poursuis les tâches indépendantes. Les chantiers P3 sont des options à chiffrer séparément. N’effectue ni déploiement, ni publication Git, ni modification de services externes dans le cadre de ce plan.

## 1. Ordre de travail et suivi

Chaque lot doit pouvoir être relu et annulé séparément. Cocher une case après avoir vérifié ses critères de sortie. Remplacer le tiret par une preuve courte, par exemple le nom du test et son résultat, ou la référence du changement si elle existe. Si un lot reste partiel, conserver la case vide et préciser le point en attente.

| Fait | Lot | Priorité | Résultat attendu | Dépendances | Preuve ou blocage |
|---|---|---|---|---|---|
| [x] | 00 | Départ | État initial reproductible | Aucune | Installation propre, 61 tests, 772 pages. Erreurs ESLint élargi et Python reproduites. |
| [x] | 01 | P1 | Environnement et contrôles cohérents | 00 | Node 24, Vite 8, Vitest 4. Lint élargi, 61 tests et 772 pages vérifiés. |
| [x] | 02 | P1 | Index fidèle aux œuvres | 00 | 69 tests et contrôle des 679 fiches. Divergences de champs testées. |
| [ ] | 03 | P1 | Passages suspects vérifiés | 02, source fiable | Trois détections aux lignes 27, 33 et 45. [Repères de relecture](relecture-mokhmad-mamakaev.md). Fac-similé requis. |
| [x] | 04 | P1 | Tests de navigation utilisables | 01 | Playwright bureau et mobile réussi. Test DOM reproduisant la perte de langue. |
| [x] | 05 | P1 | Langue de lecture et partage fiables | 04 | Partage, rechargement et historique vérifiés sur bureau et mobile. Annulation et échec du partage testés. |
| [x] | 06 | P1 | Tags et tris prévisibles | 04 | Tag russe, retrait du filtre vide, persistance, retour au tri par date et clic sur un tag pendant la saisie vérifiés sur bureau et mobile. |
| [x] | 07 | P1 | Texte lisible en cas de panne | 04 | Texte visible sans JavaScript et après panne du module. Reprise après panne de collection vérifiée. |
| [x] | 08 | P2 | Chargement limité au genre demandé | 05, 07 | Aucune collection à l’accueil, cache des chants vérifié. Après une panne de la prose, les poèmes restent lisibles sans rechargement. |
| [x] | 09 | P2 | Lecteur et catalogue plus faciles à modifier | 05, 06, 08 | Lecteur extrait en hooks et composant de texte. Navigation, rendu simple et traductions vérifiés. |
| [x] | 10 | P2 | Navigation au clavier et langues accessibles | 09 | Navigation clavier, zoom simulé à 200 %, langues, thèmes, focus mobile et impression vérifiés. |
| [x] | 11 | P2 | Pré-rendu et sitemap vérifiés automatiquement | 02, 09 | 772 routes et sitemap validés. Huit tests SEO couvrent notamment les langues, les vers, les strophes et l’URL du JSON-LD. Les métadonnées des pages absentes sont vérifiées dans Chromium. |
| [x] | 12 | P2 | CI, maintenance et documentation finalisées | Lots disponibles | CI et Dependabot préparés. Installation propre et reconstruction locales sous Node 24. Cinq tests Python sur le traitement des écarts connus et nouveaux. |
| [x] | 13 | Livraison | Recette et bilan | 12 | 89 tests Vitest, 5 tests Python, 52 tests Chromium, 772 pages SEO. Lot 03 ouvert. |

**Principes de réalisation**

- Travailler à partir de la révision réellement présente. Si un point a déjà été corrigé, vérifier le comportement et documenter la preuve sans réécrire la solution.
- Préserver les changements de l’utilisateur. À l’audit, `.gitignore` était déjà modifié. Éviter les réinitialisations Git et le formatage global.
- Séparer les mises à niveau, les corrections métier, les modifications éditoriales et les refactorisations. Tester chaque étape avant de poursuivre.
- Conserver React, React Router, Fuse.js, les fichiers JSON, le CSS et le déploiement statique. Aucun besoin identifié de serveur, de base de données ou de refonte graphique.
- Toute nouvelle chaîne visible doit exister dans `src/locales/{ce,ru,en,fr}.json`. Signaler les traductions qui nécessitent une relecture. Ne jamais inventer un texte littéraire, une attribution ou une source.
- Les noms de nouveaux fichiers et de scripts proposés ci-dessous sont indicatifs. Garder les conventions déjà en place lorsque cela simplifie la maintenance.

## 2. Lot 00 — Établir le point de départ

1. Lire le README, les consignes locales éventuelles, `package.json`, `.github/workflows/ci.yml` et les tests existants. Relever les fichiers déjà modifiés.
2. Exécuter les contrôles ci-dessous depuis la racine. Utiliser une copie de travail propre pour `npm ci` et le build si des dépendances ou artefacts locaux doivent être conservés. Le build régénère `public/sitemap.xml` et `dist/`.
3. Noter les codes de sortie, les avertissements, les tailles des fichiers produits et les écarts avec le tableau. Exécuter les commandes séparément pour observer aussi les contrôles qui suivent un échec.

```sh
git status --short --branch
git rev-parse --short HEAD
node --version
npm --version
python3 --version
npm ci
npm run check
npm run format:check
npm run generate-index -- --dry-run
python3 scripts/verify_data.py
npm exec -- eslint vite.config.js
npm run build
```

| Mesure | Référence de l’audit |
|---|---|
| Environnement | Node 24.14.1 local, Node 20 en CI, Vite 5.4.21, Vitest 2.1.9 |
| Tests et formatage | 61 tests dans 11 fichiers, tous réussis. Prettier et lint npm réussis |
| Lint élargi | Une erreur `no-undef` sur `__dirname` dans `vite.config.js` |
| Catalogue | 436 poèmes, 205 chants, 38 proses, 679 fiches, 66 œuvres multilingues |
| Textes disponibles | 532 en ce, 143 en ru, 57 en en, 61 en fr |
| Index | Aucun orphelin, aucun manquant, aucune resynchronisation |
| Contrôle éditorial | Un avertissement JS et trois occurrences signalées par Python dans la même prose |
| Build | 772 pages et 772 URL uniques. Vérification locale des canoniques, H1 et JSON-LD réussie |
| JavaScript compressé en gzip | Entrée 160,92 Ko, poèmes 259,62 Ko, chants 140,05 Ko, prose 88,19 Ko |

Ces nombres servent à comparer deux états du même corpus. Dans les tests permanents, calculer les totaux depuis les sources pour permettre de futurs ajouts. Les observations initiales proviennent de contrôles locaux, dont des rendus React temporaires. Les parcours dans un navigateur et le déploiement restent à vérifier.

## 3. P1 — Corrections prioritaires

### Lot 01 — Harmoniser la chaîne de développement

**Fichiers** · `.github/workflows/ci.yml`, `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.mjs`, README.

1. Aligner la CI et le développement sur Node 24 LTS. Documenter la version attendue et fournir un fichier de version si le projet utilise un gestionnaire compatible.
2. Vérifier la compatibilité mutuelle de Vite, `@vitejs/plugin-react` et Vitest à la date d’exécution. Choisir une branche maintenue, suivre les guides de migration dans l’ordre et vérifier chaque saut de version majeure. Conserver React 18 et React Router 6 pour isoler les changements, sauf incompatibilité démontrée.
3. Conserver le verrouillage npm. Examiner les modifications du lockfile et valider une installation propre avec `npm ci`. Ne pas forcer une résolution de dépendances incompatible.
4. Résoudre l’alias `@` avec une expression ESM portable, par exemple `fileURLToPath(new URL('./src', import.meta.url))`. Vérifier les imports dans Vite et Vitest.
5. Inclure la configuration Vite, `src/data/catalog.js` et les tests de données dans le lint. Remplacer l’exclusion de tout `src/data/` par des exclusions ciblées. Adapter les environnements navigateur, Node et tests.
6. Activer progressivement les règles recommandées JavaScript et React Hooks. Examiner les dépendances des effets et les boucles de rendu. Corriger les avertissements avant d’imposer `--max-warnings=0`.

**Sortie** · Installation reproductible, alias résolu, lint élargi réussi, tests et pré-rendu fonctionnels. Comparer les tailles générées avec le lot 00. Si la migration Vite bloque, conserver séparément les améliorations Node et lint et documenter la contrainte exacte.

### Lot 02 — Garantir que le catalogue reflète les sources

**Fichiers** · `scripts/generate-index.mjs`, `scripts/validate-data.mjs`, `src/data/integrity.test.js`, `src/data/catalog.test.js`.

1. Reproduire sur des données de test le cas observé lors de l’audit. Modifier uniquement le titre français de `bezam` sans régénérer l’index. Le validateur initial et les 61 tests acceptaient cet écart.
2. Extraire une fonction pure partagée qui produit les huit champs de chaque fiche. Conserver l’ordre existant, ajouter les nouveaux identifiants en fin de liste et garder la règle de génération des aperçus manquants.
3. Ajouter `npm run check:index` en lecture seule. Comparer en profondeur l’index attendu et le fichier enregistré. Signaler l’identifiant et le champ divergent, puis retourner un code non nul. Conserver `--dry-run` comme outil de diagnostic.
4. Vérifier les doublons, les fiches manquantes ou orphelines et les incohérences avant toute écriture. Signaler les suppressions prévues et préserver les sources. L’index est un fichier généré, jamais corrigé manuellement.
5. Formaliser le contrat des œuvres au moyen d’un schéma JSON ou d’un validateur partagé. Vérifier le genre attendu par fichier, les champs traduits de type chaîne ou null selon le champ, les dates calendaires, les tableaux de tags et les objets de liens. Respecter les variantes légitimes du corpus. Identifier séparément les écarts historiques.
6. Tester au minimum les divergences de titre, auteur, aperçu, tags, langues et date, une date impossible, un genre incohérent, les doublons et l’ajout d’une œuvre. Brancher le contrôle sur `npm run check` et le chemin de compilation.

**Sortie** · La simulation échoue avec un diagnostic précis. Après régénération, le contrôle passe et une deuxième génération ne change rien. Le corpus courant reste intact.

### Lot 03 — Relire les passages tchétchènes signalés

**Fichiers** · `src/data/prose.json`, `scripts/verify_data.py`, [conventions de palotchka](prompt-palotchka.md), [règles de recherche des sources](prompt-recherche-oeuvres.md).

1. Retrouver l’œuvre `mokhmad-mamakaev-hazachu-yoi-tulg` par son identifiant et relever les extraits signalés dans `text.ce`.
2. Examiner les mots entiers, y compris les autres mélanges latin/cyrillique. Les trois détections Python ne suffisent pas à établir l’orthographe correcte. Comparer à l’édition de référence ou à une reproduction fiable.
3. Pour chaque correction confirmée, consigner le passage avant/après, la source et le repère de page dans un bref rapport sous `docs/`. Préserver la ponctuation, les sauts de ligne et les variantes d’auteur.
4. Si la source manque, laisser les passages incertains inchangés et les lister pour relecture humaine. Ne pas assouplir les règles de validation pour obtenir un succès artificiel.
5. Après toute modification prouvée, régénérer l’index, examiner le diff, relancer les contrôles JS et Python. Rendre le contrôle Python bloquant en CI une fois le corpus validé. En attendant, conserver le diagnostic visible et signaler le lot ouvert.

**Sortie** · Toute modification est justifiée et isolée. Le contrôle Python réussit ou un rapport détaille exactement ce qui reste à confirmer.

### Lot 04 — Installer le socle de tests d’interface

1. Réutiliser Vitest. Ajouter React Testing Library, un environnement DOM compatible et les interactions utilisateur pour les tests de composants. Limiter l’environnement DOM aux tests qui le demandent.
2. Créer une aide de rendu avec routeur en mémoire et fournisseurs de langue et de thème. Réinitialiser le stockage, les minuteries et les simulations entre tests.
3. Ajouter Playwright pour les parcours réels sur le build local. Démarrer le serveur de prévisualisation sur la boucle locale et attendre qu’il soit prêt. Séparer la découverte des tests Vitest et Playwright.
4. Créer `npm run test:e2e`. Vérifier l’accueil, l’ouverture d’une fiche, le retour au catalogue et une vue mobile. Utiliser les rôles et noms accessibles. Éviter les délais arbitraires.

**Sortie** · Les suites unitaires et navigateur peuvent être lancées séparément. Le navigateur lit bien le build de la branche en cours. Les tests sont reproductibles sans accès à la production.

### Lot 05 — Conserver la langue de lecture dans le lien partagé

**Fichiers** · `src/pages/PoemDetail.jsx`, `src/utils/contentLanguage.js`, tests du lecteur.

1. Écrire un test qui ouvre `/poem/bezam?lang=ce`, sélectionne le français, partage le lien et recharge la fiche. Vérifier au départ les langues disponibles pour cette œuvre.
2. Faire du paramètre `lang` la référence de la langue de lecture. En son absence, utiliser la langue de l’interface. Garder distinctes la langue de l’interface, celle du texte et celle de la traduction parallèle.
3. Mettre à jour l’URL depuis les deux sélecteurs, y compris lorsque le texte demandé manque. Préserver les autres paramètres et le fragment. Utiliser une entrée d’historique pour un choix explicite afin que précédent et suivant restaurent la lecture.
4. Maintenir le message de traduction indisponible et les alternatives proposées. Ne pas substituer silencieusement une autre langue. Réinitialiser seulement les choix de traduction devenus incompatibles.
5. Partager l’adresse mise à jour. Tester Web Share, la copie de secours, l’annulation et l’échec du presse-papiers. Donner un retour traduit en cas d’échec réel. Conserver la canonique SEO sans paramètres.

**Sortie** · En rouvrant le lien partagé dans une session vierge, le texte choisi est affiché. Vérifier aussi précédent, suivant, changement d’œuvre et traduction parallèle.

### Lot 06 — Corriger les tags, les filtres et le tri

**Fichiers** · `PoemCard.jsx`, `PoemDetail.jsx`, `SearchBar.jsx`, `useSearch.js`, `searchUtils.js`, `Home.jsx`, `Category.jsx`, `Author.jsx`.

1. Reproduire le cas du tag `вайша` avec une interface tchétchène. L’audit a trouvé zéro résultat avec `/?tag=вайша` et deux avec `lang=all` ou `lang=ru`.
2. Centraliser la construction des liens de tags. Règle proposée pour un clic depuis une carte ou une œuvre vers l’accueil global : ouvrir toutes les langues avec `lang=all`. Dans le panneau de recherche, conserver le filtre linguistique choisi explicitement.
3. Toujours afficher les filtres actifs et permettre leur retrait, même en cas de liste vide. Sur une catégorie, ignorer un filtre de genre contradictoire lorsque le sélecteur correspondant est masqué.
4. Ajouter « Pertinence » dans les quatre langues pour les recherches textuelles. Sans tri explicite, garder le score Fuse.js avec une requête et la date sans requête. Distinguer une sélection explicite de la date de l’absence de `sort` dans l’URL.
5. Respecter les tris demandés avec une requête. Utiliser le titre réellement affiché pour le tri alphabétique. L’audit a relevé 27 clés de tri vides en français avec la règle actuelle. Utiliser une collection de test dont les différents tris donnent nécessairement des ordres distincts.
6. Couvrir les changements de langue, les filtres multiples, les anciens paramètres `tags`, la saisie temporisée, le retour navigateur et la remise à zéro de la pagination, y compris le changement de genre sur une page auteur.

**Sortie** · Le clic sur le tag depuis une œuvre russe rend les œuvres correspondantes accessibles. On peut toujours enlever le filtre. Le tri affiché correspond à l’ordre effectif après rechargement.

### Lot 07 — Préserver la lecture en cas de panne

**Fichiers** · `public/theme-init.js`, `public/init.css`, `src/main.jsx`, `src/components/utils/ErrorBoundary.jsx`, `src/pages/PoemDetail.jsx`.

1. Tester sur une page d’œuvre pré-rendue trois situations distinctes. Désactiver JavaScript, laisser le thème s’initialiser puis interrompre le chargement du module principal, enfin simuler un échec du chargement des textes après le démarrage de React.
2. Conserver le HTML pré-rendu lisible jusqu’à la prise de relais effective. Éviter qu’une classe posée par le script de thème masque le texte indéfiniment. Vérifier que la transition normale ne laisse aucun doublon de contenu ou de titre.
3. Tenir compte du fait que le HTML généré par le script SEO diffère du rendu React. Éviter une hydratation directe de deux arbres différents. En navigation interne, ne jamais afficher le texte de la fiche précédente à la place de l’œuvre demandée.
4. Préserver le thème initial, la reprise après erreur et le lien vers l’accueil. Distinguer une œuvre absente d’un échec temporaire de chargement. Vérifier qu’une nouvelle tentative fonctionne lorsque la ressource redevient disponible.

**Sortie** · Sans module principal, le titre et le texte de l’œuvre restent lisibles. Après une erreur de chargement interne, le lecteur dispose d’une sortie et d’une action de reprise fonctionnelle.

## 4. P2 — Maintenance et qualité durable

### Lot 08 — Charger seulement la collection utile

**Fichiers** · `src/data/catalog.js`, `src/data/catalog.test.js`, `src/App.jsx`, `src/pages/PoemDetail.jsx`.

1. Mesurer les requêtes d’une première visite de l’accueil puis d’une fiche avec un cache vide. Actuellement, les trois collections représentent ensemble environ 488 Ko gzip supplémentaires.
2. Conserver le catalogue léger pour les listes et les recommandations. Créer une table explicite d’imports par genre et une fonction de lecture par genre et identifiant.
3. Vérifier la correspondance genre/identifiant avec l’index. Pour une URL publique dont le genre est erroné et l’identifiant connu, préférer une redirection vers la fiche canonique en conservant la langue. Pour un identifiant inconnu, afficher la page introuvable.
4. Mutualiser les requêtes simultanées d’une même collection, conserver les succès en cache et libérer les promesses rejetées. Empêcher une réponse tardive de remplacer l’œuvre courante.
5. Adapter les tests existants qui imposent le chargement global. Conserver un contrôle de cohérence sur les trois collections dans les tests de données.

**Sortie** · Sur l’accueil, aucune collection complète n’est demandée. Ouvrir un chant charge uniquement les chants. Un second chant réutilise le cache. Une panne sur la prose ne bloque pas les poèmes. Comparer les tailles avant/après sur le même corpus.

### Lot 09 — Décomposer le lecteur et mutualiser le catalogue

1. Commencer par centraliser les langues, genres et paramètres par défaut dans un module JS pur, importable par Node et Vite. Conserver l’ordre des langues et les fonctions de sélection propres à chaque contexte.
2. Depuis `PoemDetail.jsx` (557 lignes à l’audit), extraire par petites étapes le chargement, le partage, les préférences de lecture, la sélection des traductions et les métadonnées. Isoler ensuite les blocs visuels qui ont une responsabilité claire.
3. Réutiliser un seul composant de texte dans les modes simple, parallèle et traduction en dessous. Préserver les strophes, paragraphes, espaces, réglages de taille et styles d’impression. Le nom `WorkDetail` peut remplacer le nom interne actuel sans modifier les URL.
4. Mutualiser dans `Home.jsx`, `Category.jsx` et `Author.jsx` le calcul des tags, la pagination, la barre de recherche et la grille. Conserver des en-têtes et métadonnées spécifiques à chaque page. Éviter de créer un composant générique nécessitant trop d’options.
5. Documenter avec JSDoc les structures centrales `Work`, `CatalogWork`, `Language`, `WorkType`, `ExternalLink` et `SearchFilters`. Introduire un contrôle de types ciblé si son coût reste modeste.
6. Après chaque extraction, exécuter les tests concernés et comparer le rendu avant/après. Éviter les renommages CSS sans bénéfice fonctionnel.

**Sortie** · Une modification de pagination ou de sélection de langue a un seul emplacement logique. Aucun changement involontaire du rendu, des URL ou des textes. Les quatre langues et les deux thèmes restent utilisables.

### Lot 10 — Accessibilité et usage mobile

1. Donner aux champs de recherche du catalogue et des auteurs un libellé traduit indépendant du texte indicatif. Prévoir un lien d’évitement vers la zone principale.
2. Dans `Tag.jsx`, utiliser un bouton natif pour filtrer et un lien pour naviguer. Conserver un élément simple pour un tag statique. Éviter d’imbriquer des éléments interactifs dans les cartes.
3. Exposer l’état des boutons de langue, de type et de mode de lecture avec une sémantique adaptée, par exemple `aria-pressed`. Rendre le focus visible et restituer le focus au bouton après la fermeture du menu mobile par Échap.
4. Affecter `lang` au titre, à l’aperçu et à chaque bloc de lecture selon la langue du texte effectivement rendu. Vérifier une interface française affichant du tchétchène et du russe en parallèle.
5. Dans `SearchBar.jsx` et son CSS, empêcher les tags hors de la zone repliée de recevoir le focus. Recalculer le débordement au redimensionnement. Annoncer le nombre de résultats après stabilisation de la recherche avec une région de statut discrète.
6. Activer les règles pertinentes de `eslint-plugin-jsx-a11y`. Tester au clavier et à 200 % de zoom, en thème clair et sombre, sur une largeur mobile et une largeur bureau.

**Sortie** · Le parcours recherche → filtre → fiche → traduction → retour fonctionne au clavier. Aucun contrôle invisible ne retient le focus. Les langues du texte et de sa traduction sont distinctement exposées dans le DOM.

### Lot 11 — Automatiser les contrôles SEO

**Fichiers** · `scripts/prerender-seo.mjs`, `scripts/generate-sitemap.mjs`, `src/utils/pageMeta.js`, `index.html`, `public/robots.txt`, `public/llms.txt`, `vercel.json`.

1. Définir une référence commune pour le domaine public à partir de `homepage`. Conserver la possibilité de produire un build de test pour un autre domaine sans changer le domaine public enregistré. Vérifier également les fichiers statiques qui mentionnent le domaine.
2. Partager les fonctions pures de construction des chemins, des titres, des descriptions et des données structurées lorsque les règles coïncident. Conserver les différences intentionnelles entre pré-rendu multilingue et interface localisée.
3. Créer `npm run check:seo`, à exécuter après le build. Calculer indépendamment les routes attendues depuis les œuvres et attributions, puis comparer leurs ensembles au sitemap et aux pages générées. Gérer les caractères cyrilliques, les espaces et les accents dans les slugs.
4. Contrôler chaque page concernée. Exiger une canonique cohérente, un titre, un H1 principal, une description, du JSON-LD lisible et le texte attendu pour les œuvres. Vérifier la présence de `llms-full.txt`. Exclure les fichiers HTML techniques de vérification du domaine du comptage des routes.
5. Tester une page absente et une canonique incorrecte sur des copies de test. Vérifier que le contrôle échoue en indiquant la route. Utiliser une date de modification fiable pour `lastmod` ou l’omettre si aucune date fiable n’existe.
6. Distinguer la page introuvable React du statut HTTP renvoyé par l’hébergement. Documenter la vérification à effectuer sur une prévisualisation autorisée avant toute modification des règles de réécriture Vercel. Préserver les accès directs aux œuvres et aux auteurs.

**Sortie** · Avec le corpus de référence, 772 routes valides. Une nouvelle œuvre fait évoluer automatiquement les attentes. Un test local ne suffit pas à conclure sur le statut HTTP en production.

### Lot 12 — Finaliser la CI et le guide de maintenance

1. Prévoir une installation propre avec Node 24, npm et Python. Dans le workflow, exécuter le formatage, les validations, le lint et les tests, puis le build, le contrôle SEO et les tests navigateur. Installer le navigateur requis en CI. Ne pas annoncer une CI distante réussie sans résultat effectivement observé.
2. Définir les permissions minimales du workflow de lecture et vérifier la compatibilité des actions utilisées. Préparer une configuration de mises à jour périodiques pour npm et GitHub Actions, avec revue humaine des changements majeurs. Éviter les mises à niveau automatiques sans tests.
3. Mettre à jour le README avec les versions, les commandes, les règles de génération, les étapes de traduction et la procédure de reprise après erreur. Clarifier la différence entre le site Vercel et les instructions de déploiement alternatives. Préserver les rapports éditoriaux historiques.
4. Rédiger une courte procédure de maintenance dans `docs/`. Décrire comment retrouver une version validée, reconstruire le site, restaurer les sources littéraires et vérifier le résultat. Éprouver la reconstruction dans une copie locale.
5. Documenter la séparation entre les garanties du code et les responsabilités de l’hébergement. Pour chaque point, consigner le périmètre, la preuve disponible et les contrôles opérationnels restant à confirmer. Couvrir les droits de publication, la maintenance des dépendances, les en-têtes prévus, la gestion des erreurs et les alertes.
6. Prévoir une supervision proportionnée à un site public. Éviter la collecte des requêtes de recherche, des contenus lus et des URL complètes. Toute activation d’un service externe reste une décision distincte du propriétaire.

**Sortie** · Un contributeur peut reproduire les contrôles depuis le README. Les limites de la vérification locale sont explicites. Le projet ne revendique aucune certification OWASP sur la seule base de ce travail.

**Références à revalider à l’exécution** · [Versions Node.js](https://nodejs.org/en/about/previous-releases), [maintenance Vite](https://vite.dev/releases), [OWASP Top 10:2025](https://top10.owasp.org/2025/), [OWASP ASVS](https://asvs.owasp.org/). Le Top 10 sert à classer les risques. L’ASVS permet de documenter des exigences vérifiables adaptées au périmètre du site.

## 5. Lot 13 — Recette finale et restitution

### Contrôles automatisés

Depuis une installation propre, exécuter les commandes suivantes. Les scripts `check:index`, `check:seo` et `test:e2e` doivent avoir été créés dans les lots précédents. Si `check:index` est déjà inclus dans `check`, une seule exécution suffit.

```sh
npm ci
npm run format:check
npm run check:index
npm run check
python3 scripts/verify_data.py
npm run build
npm run check:seo
npm run test:e2e
git diff --check
git status --short
```

### Matrice de recette

| Parcours | Résultat à vérifier |
|---|---|
| Accueil, catégorie et auteur | Recherche, filtres, pagination et retour cohérents |
| Recherche sans résultats | Filtres actifs visibles et supprimables |
| Poème, chant, prose | Texte correct, une seule collection chargée au premier accès |
| Fiche multilingue | Partage, rechargement et historique restaurent la langue |
| Traduction absente | Message clair et choix des langues disponibles |
| Modes parallèle et dessous | Bonne langue par colonne, lecture possible sur mobile |
| Auteur en alphabet cyrillique | Lien direct, rechargement et canonique cohérents |
| Conditions dégradées | Stockage bloqué, module absent, échec puis reprise du chargement |
| Navigation clavier | Menu, tags, partage et sélecteurs accessibles |
| Présentation | Tester les quatre langues, les deux thèmes, le zoom et l’impression |
| SEO et pages inconnues | HTML pré-rendu utile, canonique correcte et page introuvable explicite |

### Compte rendu attendu de Sol

- Résumer chaque lot réalisé, partiel ou bloqué et les fichiers concernés.
- Donner les commandes réellement exécutées, le nombre de tests, les avertissements restants et la portée des tests navigateur.
- Comparer les volumes de données, le nombre de pages et les tailles transférées avant/après sur un même corpus.
- Distinguer les modifications éditoriales vérifiées des passages encore incertains. Mentionner toute différence de texte, d’identifiant ou de route.
- Lister les contrôles externes non réalisés et les décisions qui restent au propriétaire. Indiquer comment annuler chaque groupe de changements sans toucher au travail préexistant.
- Vérifier le diff final et les fichiers non suivis. Exclure les sorties de build, rapports temporaires et fichiers de test générés. Conserver les tests de régression et la documentation utiles au dépôt.

## 6. P3 — Options à évaluer après la recette

| Chantier | Condition justifiant de le lancer |
|---|---|
| Migration TypeScript progressive | Des erreurs de contrat persistent malgré les schémas et JSDoc |
| Un fichier de données par œuvre | La mesure mobile montre que le chargement par genre reste trop lourd |
| Chargement différé des pages et de Fuse.js | Le profilage désigne ces modules comme un coût initial significatif |
| Budget de performance en CI | Des mesures stables permettent de fixer des seuils réalistes |
| Réorganisation approfondie de la documentation | La croissance du nombre de contributions rend le guide courant difficile à parcourir |

Pour chaque option pertinente, fournir le bénéfice attendu, la mesure de départ, le coût estimé et la stratégie de retour arrière. Terminer la restitution des lots P1 et P2 avant d’engager un chantier optionnel.

## 7. Bilan d’exécution

| Lots | Modifications |
|---|---|
| 00–02 | Point de départ reproduit. Node 24, Vite 8, Vitest 4 et lint étendu. Génération et contrôle de l’index partagent la projection des fiches. |
| 03 | Lot ouvert. La transcription retrouvée présente aussi des caractères mixtes. Le rapport indique les passages à vérifier. [Relecture de la prose](relecture-mokhmad-mamakaev.md) |
| 04–07 | Tests DOM et navigateur. Langue dans l’URL, partage et historique. Tags globaux multilingues, filtres supprimables et tris explicites. Le HTML statique reste visible si le module échoue. La reprise recharge la page. |
| 08–10 | Import et cache par genre, redirection des liens de genre incohérent, lecteur décomposé, catalogue mutualisé, commandes accessibles au clavier, langues du texte explicites et menu mobile modal. |
| 11–12 | Validation de l’artefact statique, configuration du domaine depuis `homepage`, CI Node/npm/Python/Chromium, suivi des dépendances et guide de reconstruction. [Maintenance](maintenance.md) |

### Mesures et contrôles

| Commande | Résultat dans la copie de recette |
|---|---|
| `npm ci` · Node 24.14.1 | Installation propre réussie |
| `npm run format:check` | Réussi |
| `npm run check:index` | 679 fiches cohérentes. Titre divergent détecté sur une copie de test et régénération idempotente vérifiée |
| `npm run check` | Lint sans avertissement ESLint et 89 tests Vitest réussis. Un avertissement éditorial du validateur JS concerne le lot 03 |
| `npm run build` et `npm run check:seo` | 772 pages vérifiées. Suppression simulée d’une page détectée |
| `npm run test:e2e` | 52 tests réussis sur Chromium, 26 par profil bureau et mobile |
| `npm audit` | Zéro alerte dans le résultat enregistré lors de la première recette. Non relancé lors de la reprise |
| `python3 -B -m unittest discover -s scripts -p 'test_*.py'` | 5 tests réussis, dont une seconde occurrence et un identifiant orphelin |
| `python3 scripts/verify_data.py --ci` | Code 0 avec trois avertissements ciblés. Les autres erreurs sont bloquantes |
| `python3 scripts/verify_data.py` | Code 1 pour les trois occurrences du lot 03 |
| `git diff --check` | Réussi |

- Le corpus compte toujours 679 œuvres. `git diff --exit-code -- src/data/'*.json'` confirme que les trois collections et l’index correspondent à la révision de référence.
- Le contrôle SEO vérifie 772 routes, l’ensemble du sitemap, les canoniques, les titres, le JSON-LD et les textes pré-rendus. Le build avec un domaine temporaire a aussi été vérifié.
- Un premier accès à une œuvre demandait environ 488 Ko gzip de textes. Il demande maintenant 263 Ko pour un poème, 142 Ko pour un chant ou 89 Ko pour une prose. Une deuxième fiche du même genre réutilise le module. Le fichier d’entrée passe de 161 à 167 Ko gzip environ. Ces chiffres viennent du build et les requêtes ont été contrôlées dans Chromium.
- npm a signalé 12 dépendances affectées lors de l’installation de référence. La mise à niveau de React Router vers la branche 7 et les mises à jour transitives de `cross-spawn` et `semver` ont levé les alertes restantes. L’audit en ligne de la première recette avait retourné zéro alerte connue.
- Vite signale encore des fichiers volumineux avant compression. npm signale aussi la fin de support d’ESLint 9. Cette version est encore requise par les versions installées des extensions React et JSX a11y. Les extensions devront prendre en charge ESLint 10 avant la prochaine migration.
- La relecture des nouvelles formulations d’interface tchétchènes, le contrôle Python du lot 03 et la vérification des en-têtes et statuts HTTP sur Vercel restent à traiter. Les tests navigateur ont utilisé Chromium avec profils bureau et mobile.

### Reprise du 16 décembre 2026

- **Lots 03 et 12** · La relecture reste ouverte. Le fichier `scripts/test_verify_data.py` vérifie que le mode CI de `scripts/verify_data.py` n’autorise qu’une occurrence par extrait connu. Le workflow ne masque plus les autres erreurs Python. La similitude entre deux poèmes d’Arsanukaev reste signalée comme variante [déjà documentée](ajout-poemes-tchetchenes-2026-11-10.md).
- **Lots 06 et 09** · Dans `useSearch.js`, les liens et l’historique annulent la saisie en attente. Un filtre ou un tri valide la saisie dans la même URL. Après un échec intermittent sur mobile, chaque scénario de saisie en attente a été répété cinq fois sur chaque profil, soit 20 succès. Effacer la recherche rétablit le tri par date si la pertinence était sélectionnée. L’index Fuse est construit à la première recherche textuelle. `searchUtils.test.js` distingue les cinq ordres de tri et vérifie les titres de remplacement.
- **Lots 07 à 09** · Dans `e2e/reader.spec.js`, comparaison du texte de chaque paragraphe rendu par React avec les sources de `nana`, `illi-turpala` et `mokhmad-mamakaev-hazachu-yoi-tulg`. Contrôle de l’unicité du titre principal et du retrait de la copie statique. La simulation d’un échec de la prose suivie d’une lecture de poème passe sur les deux profils.
- **Lot 11** · `pageMeta.js` retire les descriptions et l’URL de partage obsolètes sur les pages indisponibles. `scripts/seo-checks.mjs` compare le texte de chaque paragraphe, les retours à la ligne, les langues et l’URL des données structurées. Les huit tests incluent des erreurs simulées. Les 772 pages générées passent le contrôle.
- **Portée** · Vérifications locales sur Node 24.14.1. Aucun déploiement, aucune publication Git, aucune exécution distante de GitHub Actions. Les constats portent sur les versions locales testées et ne constituent pas une certification OWASP.

### Pour revenir sur un groupe de changements

Utiliser la révision `806319a` comme référence et examiner les différences par fichier. Conserver les changements locaux préexistants, notamment `.gitignore`. Les fichiers applicatifs partagés entre lots demandent une restauration sélective par bloc.

- **Outils et CI** · `.nvmrc`, `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.mjs`, `.github/` et `playwright.config.js`. Traiter ensemble la version de React Router et les adaptations de routeur dans `App.jsx` et l’aide de rendu.
- **Catalogue et validation** · `scripts/catalog-index*`, `scripts/validate-data.mjs` et `scripts/generate-index.mjs`. Rétablir conjointement les commandes correspondantes dans `package.json`. Le corpus n’a subi aucune modification de restitution.
- **Navigation et interface** · Les pages, hooks, composants, styles et fichiers de traduction concernés. Garder les tests des comportements que l’on souhaite conserver. Procéder par parcours, puis exécuter `npm run check` et Playwright.
- **SEO et reprise statique** · `scripts/prerender-seo.mjs`, `scripts/generate-sitemap.mjs`, `scripts/check-seo.mjs`, `scripts/seo-checks*`, utilitaires de domaine, initialisation du thème et montage de React. Le générateur et le point de montage doivent évoluer de concert. Régénérer le build après restauration.
