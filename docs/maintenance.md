# Maintenance du portail

## Reconstruire une version connue

1. Identifier la dernière révision dont les contrôles sont verts et garder son identifiant.
2. Préparer une copie de travail de cette révision. Récupérer ensemble `poems.json`, `songs.json`, `prose.json` et l’index de cette révision si une restauration éditoriale est requise.
3. Utiliser Node 24 et Python 3, exécuter `npm ci`, puis `npm run check`, `python3 scripts/verify_data.py --ci` et `npm run build`. Les [trois avertissements connus](relecture-mokhmad-mamakaev.md) restent à examiner.
4. Exécuter `npm run check:seo`, puis `npm run test:e2e` avec Chromium installé. Contrôler une fiche dans chaque genre, une fiche multilingue et les liens auteurs.
5. Pour ne restaurer qu’une œuvre, comparer son enregistrement avec la révision validée, rétablir les champs confirmés, lancer `npm run generate-index` et relire le diff avant compilation.

En cas d’erreur de chargement, le bouton de reprise recharge la page et la langue choisie reste dans l’URL. Un rechargement complet permet une nouvelle tentative lorsque le navigateur a mémorisé l’échec d’un import.

## Contrôles d’exploitation

| Sujet | Preuve dans le dépôt | À confirmer sur une prévisualisation autorisée ou dans les paramètres |
|---|---|---|
| Droits de publication | Workflow de lecture et fichier de verrouillage | Protection de la branche, accès GitHub et Vercel, gestion des comptes de publication |
| Dépendances | `npm ci`, Dependabot et contrôles locaux | Examiner les alertes et tester les mises à niveau proposées |
| Transport et en-têtes | Politique CSP et autres en-têtes déclarés dans `vercel.json` | HTTPS, redirections et en-têtes réellement reçus, y compris sur une fiche détaillée |
| Référencement | Sitemap et contenu généré validés après compilation | Accès directs à un auteur cyrillique et à chaque genre, statut HTTP de la route inconnue |
| Erreurs et restauration | Écran de reprise, contenu statique et procédure locale | Exercices de restauration et revue des erreurs hébergeur |
| Supervision | Parcours navigateur sur le build local | Si un suivi est activé, privilégier la disponibilité et les catégories d’erreur agrégées. Écarter les recherches, les contenus lus et les URL complètes. |

Consigner les dates, les versions et les résultats des contrôles. Vérifier les dépendances régulièrement avec `npm audit`. Le résultat varie avec le registre et les avis publiés. Le Top 10 fournit une grille de risques et l’ASVS des exigences vérifiables. [OWASP Top 10](https://top10.owasp.org/2025/) · [ASVS](https://asvs.owasp.org/)
