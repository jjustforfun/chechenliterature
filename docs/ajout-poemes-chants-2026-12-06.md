# Ajouts du 6 décembre 2026 — poèmes et chants

Le catalogue passe de **674 à 679 œuvres** : trois poèmes de Лёма Ибрагимов et
deux chants populaires, dont les corps sont en tchétchène uniquement. Aucune
traduction n'a été inventée : les titres non tchétchènes et les autres textes
restent `null`. L'année de composition n'est pas connue.

## Sources et pièces retenues

- [Стихи.ру — Ибрагимов Лёма, «на чеченском»](https://stihi.ru/2010/10/19/2657),
  publication du 19 octobre 2010, recueil de poèmes sous le nom de l'auteur :
  - `ibragimov-san-kam`, «Сан къам» ;
  - `ibragimov-dogha-doghush`, «ДогӀа догӀуш» ;
  - `ibragimov-peta`, «ПетӀа».
- [Орга — «Безаман эшарш»](https://orga.narod.ru/folklor/c471.htm), dans
  *Чеченский фольклор (Нохчийн фольклор)*, recueil établi par Ш. А. Джамбеков,
  Grozny, «Книга», 1991 :
  - `folk-bezaman-eshar-shovdan-yistekh`, n° 9, titre construit sur le premier vers ;
  - `folk-bezaman-eshar-kho-zhima-volu-dela`, n° 11, titre construit sur le premier vers.

L'attribution des deux chants est collective (`Халкъан`), non à un interprète.
Les tags existaient déjà ; Ибрагимов est déjà dans le catalogue et le dictionnaire
des noms. Les sauts de lignes parasites du site Орга ont été ressoudés ; les
strophes séparées par des lignes vides ont été délimitées pour la lisibilité,
les mots et la ponctuation de la source étant conservés. Pas de traduction
éditoriale des titres ni des textes.

## Recherche et dédoublonnage

Comparaison aux trois fichiers complets : identifiants, titres dans les langues
disponibles, premiers vers, textes intégraux et similarité `SequenceMatcher`
(normalisation NFKC, casse et ponctuation). Les cinq candidats ne présentent
pas de titre ni premier vers identique ; aucune proximité textuelle susceptible
d'être un doublon n'a été relevée. Des tests automatisés vérifient aussi les
premiers vers et textes exacts dans toutes les langues.

Écartés comme déjà présents : «Лаам» d'Ибрагимов (`ibragimov-laam`),
«Самах, гӀенах…» et «ХӀинца яц хьо хьалха санна…» de Хасаров
(`khasarov-sharani-samakh-ginakh`, `khasarov-sharani-hintsa-yats`),
ainsi que «Турпал Нохчочух илли» (`illi-turpal-nohcho`, consulté sur
[Нохчалла](https://nohchalla.com/literatura/folklor/865-turpal-nohcho-illi)).
Le chant n° 8 de la section «Ӏер-дахаран хьокъехь эшарш» d'Orga est aussi
présent (`folk-ier-dakharan-eshar-kho-soha-valar-ben`). Les autres numéros
consultés n'ont pas été systématiquement dépouillés.

## Palotchka et points à relire

Les fiches ont été préparées directement avec **Ӏ U+04C0**, sans modifier en
masse les données préexistantes. Tableau de transcription des substitutions
adjacentes au cyrillique dans les nouveaux champs (les aperçus répètent du texte) :

| Identifiant | titre | texte | aperçu | Exemple avant → après |
| --- | ---: | ---: | ---: | --- |
| `ibragimov-san-kam` | 0 | 1 | 0 | `Iазап` → `Ӏазап` |
| `ibragimov-dogha-doghush` | 2 | 22 | 4 | `ДогIа` → `ДогӀа` |
| `ibragimov-peta` | 1 | 9 | 1 | `ПетIа` → `ПетӀа` |
| `folk-bezaman-eshar-shovdan-yistekh` | 2 | 3 | 2 | `хитIа` → `хитӀа` |
| `folk-bezaman-eshar-kho-zhima-volu-dela` | 0 | 4 | 0 | `д1асалестош` → `дӀасалестош` |

Aucun cas adjacent à un chiffre à trancher dans ces nouveaux champs. Dans le
n° 9, `Хъо` et `Бохургхилла` sont reproduits tels que publiés, sans correction
conjecturale ; une relecture tchétchène et une comparaison avec l'imprimé seraient
utiles. Le contrôle général `verify_data.py`, lancé avant et après, signale les
**mêmes 10 substitutions préexistantes**, aucune ambiguïté et aucun problème
nouveau : 6 dans poems, 3 dans prose et 1 dans index. Ce contrôle sort donc
encore avec le code 1 ; aucune correction globale n'a été appliquée sans
validation explicite. Voir aussi `relecture-tchetchene-cles.md` pour l'OCR ancien.

## Vérifications et retour arrière

- `npm run generate-index` : 679 entrées, 5 nouvelles, aucun orphelin.
- `npm run check` : réussi, 50 tests ; avertissement OCR préexistant dans
  `mokhmad-mamakaev-hazachu-yoi-tulg`.
- `npm run build` : réussi, avertissement Vite sur la taille de certains chunks.
- `python3 scripts/verify_data.py` : sortie 1, rapport identique à l'état initial
  (10 résidus anciens ; aucun nouveau doublon détecté).
- `npm run format:check` et `git diff --check` : réussis.

Pour annuler après création d'un commit dédié : `git revert <commit-du-lot>`.
Avant commit, restaurer uniquement les fichiers de ce lot depuis leur version
précédente et supprimer ce rapport et le test dédié, en préservant tout autre
travail éventuel.
