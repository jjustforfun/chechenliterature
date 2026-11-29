# Ajout du 29 novembre 2026 — 22 chants folkloriques (Orga + Waynakh Online)

Lot de **22 chants folkloriques tchétchènes** ajoutés à `src/data/songs.json`.
Le catalogue passe de **652 à 674 œuvres**.

Toutes les œuvres sont **anonymes** (`author: "Халкъан"`, `author_years: "Unknown"`),
conformément à la convention du catalogue pour le folklore. Les interprètes des deux
chants issus de Waynakh Online (Мекка Межиева, Хизир Ульбиев) sont cités dans le
champ `source`, pas dans `author` (l'auteur réel n'est pas identifié — voir § 6).

Les corps de texte sont **uniquement en tchétchène** (`text.ce`). Seuls les
**titres** portent une traduction littérale ou descriptive, **non relue**.

---

## 1. Sources visitées

### 1.1 Орга — «Нохчийн фольклор» (`https://orga.narod.ru/folklor/main.htm`)

Recueil : *Чеченский фольклор (Нохчийн фольклор)*, сост. **Ш. А. Джамбеков**,
Грозный : «Книга», 1991. Même pièges que les lots précédents : substituts de
palotchka (`1`/`I`/`l`/`|`), vers balisés `<p>` avec retours parasites internes,
titres de sections commençant par le chiffre « 1 » (numéro de chapitre, pas une
palotchka).

| Page | Section du recueil | N° retenus ce lot | N° écartés ce lot (et pourquoi) |
|---|---|---|---|
| [`c27.htm`](https://orga.narod.ru/folklor/c27.htm) | **Тийжамаш** (7 sous-sections de lamentations) | **9** (№ 1, 2, 3, 5, 8, 9, 12, 15, 18) | № 4, 11, 19 (variantes courtes de № 3 et № 9) ; № 6 (texte tronqué/inachevé) ; № 7 (plainte encadrée par une anecdote en prose) ; № 10, 16 (variantes très proches de № 8 et № 15) ; № 17 (variante quasi identique de № 15, même incipit «Когара дуьйна коьрте хьийзаш») |
| [`c20.htm`](https://orga.narod.ru/folklor/c20.htm) | **Къинхьегаман эшарш** (chants de travail) | **4** (№ 3, 24, 28, 30) | № 5 (variante de № 4, déjà au catalogue) ; № 10, 11 (fragments de 2 vers, proches de № 8–9) ; № 16, 20 (variantes de № 18 et № 17, déjà au catalogue) ; № 27 (variante du № 26, déjà au catalogue) |
| [`c5.htm`](https://orga.narod.ru/folklor/c5.htm) | **Адатийн поэзи** — II. «Зуда ялор-йигарца йоьзна эшарш» (№ 2, 4), III. «Говр хьовзон йиш» | **3** | I-2, I-3 (variantes de I-1/I-4, déjà au catalogue) |
| [`c36.htm`](https://orga.narod.ru/folklor/c36.htm) | **Сардамаш** (imprécations rituelles) | **4** (№ 8, 10, 11, 12) | № 1, 3, 4 (formules d'une seule ligne) ; № 5, 6, 9, 13 (anecdotes en prose encadrant les formules) ; № 14 (vers cité à l'intérieur d'un récit) |

Avec ce lot, les sections `c27.htm` (№ 1–3, 5, 8, 9, 12, 15, 18), `c20.htm`
(№ 3, 24, 28, 30), `c5.htm` (II-2, II-4, III) et `c36.htm` (№ 8, 10–12) sont
**dépouillées** ; les autres rubriques restent listées au § 4.1 du prompt général.

### 1.2 Waynakh Online — rubrique « Paroles de chansons » (`https://www.waynakh.com/fr/category/paroles-de-chansons/`)

La catégorie a été **dépouillée intégralement** (11 billets, 2012–2014). Bilan :

- **4 doublons exacts** (même texte tchétchène déjà au catalogue) :
  « Дашо гӀаргӀулеш » (Бисултанов/Бетелгереев) =
  `bisultanov-as-khan-chabaneh-gajga-jucur-ju` ; « Gouyre » (Гуьйре) =
  `bisultanov-guyre` ; « Noxçiyçö » (Хатуев/Димаев) = `khatuev-nokhchiycho` ;
  « Miçaxh Yu » (Гацаев) = `gatsaev-michakh-yu` ; « Geçdelah, Latta » (Токкаев) =
  `tokkaev-gechdelakh-latta` ; « La terre de nos pères » (Астамирова) =
  `yarichev-zemlya-ottsov` ; « Indagach » (Бисултанов/Келоев) =
  `bisultanov-iindagiash` — soit **7 doublons** au total, écartés.
- **2 retenus** : « Вадо везар хӀо » (исп. Мекка Межиева) et « Сан хьомениг »
  (исп. Хизир Ульбиев) — textes cyrilliques complets sur la page, sans traduction
  FR (le billet ne donne qu'une translittération latine). « Сан хьомениг » figure
  dans la liste des « Старинные чеченские песни » de `nohchalla.com`
  (<https://nohchalla.com/media/chechenskie-pesni/633-starinnye-chechenskie-pesni>),
  ce qui soutient l'attribution « Халкъан » (répertoire traditionnel).
- **1 écarté** : « Noxçiy Qham » (исп. Вахид Аюбов) — attribution ambiguë : le
  billet ne nomme ni poète ni compositeur ; le texte (guerre, appel religieux)
  ressemble à une composition récente de l'interprète. Écarté par prudence
  (règle « en cas de doute raisonnable : écarter »).
- **1 non pertinent** : « Berallexh – Groupe illi » (page d'album, pas de paroles).

### 1.3 Recherches internet complémentaires

- Recherche « чеченские народные песни тексты илли нохчийн эшарш халкъан » →
  hymne « Шатлакхан илли » (lyricstranslate, Wikipedia ce, rutube) : **non
  retenu** — texte officiel contemporain (paroles Хож-Ахьмад Кадыров), hors
  périmètre folklore.
- `nohchalla.com` « Берийн фольклор » (post 41) : contenu déjà couvert par le lot
  du 2026-11-11 (`folk-beriyn-eshar-*`).
- `nohchalla.com/media/chechenskie-pesni/633-starinnye-chechenskie-pesni` :
  liste d'anciens chants **avec enregistrements mais sans paroles** — utile
  comme index d'attribution, pas comme source de textes.

---

## 2. Récapitulatif des œuvres ajoutées (22)

| # | ID | Titre / incipit (ce) | Origine |
|---|---|---|---|
| 1 | `folk-tiizhamas-va-akhya-yinarg-yala-khan` | Ва, ахьа йинарг яла хьан, везни дела… | c27, ЙоӀ нанна, № 1 |
| 2 | `folk-tiizhamas-aykhya-yinarg-loyla-khan` | Айхьа йинарг лойла хьан… | c27, ЙоӀ нанна, № 2 |
| 3 | `folk-tiizhamas-dada-khuna-yinarg-yala-khan` | Дада-а, хьуна йинарг яла хьан!… | c27, ЙоӀ дена, № 3 |
| 4 | `folk-tiizhamas-tserachu-das-nanas-zha-te-vakhana` | ЦӀерачу дас-нанас жа тӀе вахана бохуш… | c27, Зуда цӀийндена, № 5 |
| 5 | `folk-tiizhamas-va-nanas-yinarg-genara-nek` | Ва нанас йинарг яла хьан!… | c27, Йиша вешинан, № 8 |
| 6 | `folk-tiizhamas-gaga-nanas-yinarg-yala-khan` | Гага-а, нанас йинарг яла хьан,… | c27, Йиша вешинан, № 9 |
| 7 | `folk-tiizhamas-bagara-mott-setseachu-khenakh` | Нанас йинарг яла хьан, Хьан багара мотт сецначу хенахь… | c27, Йиша вешинан, № 12 |
| 8 | `folk-tiizhamas-kogara-dunna-korte-khyyzash` | Нанас йинарг яла хьан, Когара дуьйна коьрте хьийзаш… | c27, Йиша йишина, № 15 |
| 9 | `folk-tiizhamas-va-kho-vina-khain-nana` | Ва хьо вина хьайн нана яла хьан делаӀ… | c27, Нана кӀантана, № 18 |
| 10 | `folk-work-khonka-khonka-karabe` | Хьонка, хьонка, карабе… | c20, Хьонка боккхуш, № 3 |
| 11 | `folk-work-guota-san-urd` | Гуота, сан урд ахь ахалахъ кӀорга… | c20, Гота охуш, № 24 |
| 12 | `folk-work-chkhov-chkhov-chkhov` | Чхьов, чхьов, чхьов… | c20, Мангал хьокхуш, № 28 |
| 13 | `folk-work-tsatsa-tsatsa-lastalakh` | Цаца, цаца ласталахь… | c20, Ахьар лоцуш, № 30 |
| 14 | `folk-adatty-poezia-kho-dala-vyitiyla` | Хьо дала вуьтийла… | c5, II, № 2 |
| 15 | `folk-adatty-poezia-nuskal-doghu-la-la-la` | Нускал догӀу, ла-ла-ла… | c5, II, № 4 |
| 16 | `folk-govr-khovzon-yish` | ХӀе воьду сир-дин бере… | c5, III «Говр хьовзон йиш» |
| 17 | `folk-sardam-shain-khasha-voghu-nek` | Шайн хьаша вогӀу некъ… | c36, Сардамаш, № 8 |
| 18 | `folk-sardam-yolayala-enash-doylla` | Йолаяла энаш доьлла… | c36, Сардамаш, № 10 |
| 19 | `folk-sardam-as-tsa-bina-bokham` | Ас ца бина бохам хуьйла хьуна… | c36, Сардамаш, № 11 |
| 20 | `folk-sardam-shinari-diynakh-shi-loyla` | Шинари дийнахь - шиъ лойла хьан… | c36, Сардамаш, № 12 |
| 21 | `folk-vado-vezar-kho` | Вадо везар хӀо (исп. Мекка Межиева) | Waynakh Online |
| 22 | `folk-san-khomenig` | Сан хьомениг (исп. Хизир Ульбиев) | Waynakh Online |

**Tags** (vocabulaire existant uniquement) : `илли`, `халкъан` partout ;
`бала` + `нана`/`доьзал` pour les тийжамаш ; `къинхьегам` pour c20 ;
`гӀиллакх`/`забаре` pour les chants d'adat ; `безам` (+ `даймохк`) pour les
deux chants Waynakh.

---

## 3. Normalisations appliquées

### 3.1 Palotchka

Tous les substituts (`1`, `I`, `l`, `|`) directement collés à du cyrillique ont
été remplacés par **Ӏ (U+04C0)** dans les champs `ce` : ex. `к1ант` → `кӀант`,
`Х1ай` → `ХӀай`, `1аьржа 1арг1а` → `Ӏаьржа ӀаргӀа`, `делаъ` → `делаӀ`,
`х1ай` → `хӀай`, `д1айахна` → `дӀайахна`, `г1илпа` → `гӀилпа`,
`П1ераска` → `ПӀераска`, `К1иран` → `КӀиран`, `ворх1е` → `ворхӀе`,
`наь1алт` → `наьӀалт`, `х1ей` → `хӀей`, `1овдал` → `Ӏовдал`, `1ойла` → `Ӏойло`,
`дотаг1` → `доттагӀ`… pardon : `дотагӀ` (forme de la source, non modifiée).
Aucune palotchka hors champ `ce` (les titres `ru` «Вадо везар хо…» et
«Говр хьовзон йиш…» ont été reformulés sans palotchka pour respecter la règle
« 0 palotchka en ru/en/fr » — première passe corrigée en cours de lot).

### 3.2 Balisage uCoz

- Retours à la ligne parasites **à l'intérieur des vers** ressoudés
  (ex. «Вай дела\nяла хьан ахь йинар…» → une ligne) ; les ruptures réelles entre
  vers sont conservées.
- `c27.htm` : chaque vers était un `<p>` séparé ; les fragments incomplets ont
  été ressoudés selon la syntaxe.
- Waynakh : chaque ligne était un `<p>` ; aucune strophe n'étant marquée dans la
  source, les chants № 21–22 sont rendus en blocs continus de lignes (fidèle à
  la mise en page source).

### 3.3 Corrections OCR assumées (signalées pour relecture native)

| Source | Rendu | Motif |
|---|---|---|
| `ца1 бен вацарий` (c27 № 9), `Ца1 бен да ца хуьлу` (c27 № 3), `Сан ца1 бен воцу/воцуш` (№ 9) | `цхьа бен…` | «1» = palotchka donnerait `цӀа` («maison »), contresens ; l'OCR a perdu `хь` de `цхьа` (« un seul ») |
| `жа1унаша` (c27 № 5) | `жӀаьнаша` | «1» = palotchka donnerait `жаӀунаш`, inexistants ; mot attendu `жӀаьнаш` («loups») |
| `йннарг` (c27 № 9) | `йинарг` | lettre perdue par l'OCR (le même mot est correct ailleurs dans la pièce) |
| `Хьо дала вуьтийла*` + note de bas de page (c5 II-2) | astérisque et note supprimés | note lexicographique hors poème (convention du catalogue) |

### 3.4 Conserves volontairement (transcription fidèle)

Graphies et formes incertaines **non corrigées** : `везни` (№ 1), `Хьайл` (№ 2),
`ма-дду` (№ 3), `кхааца`/`пана махкахь` (№ 8), `валаре`/`баьрчи`/`иэцна` (№ 9),
`ХьошалгӀа` (№ 18), `Мало` (c20 № 3), `безза`/`гомхе` (c27 № 5, c20 № 24),
`хьуш` (Waynakh) — à relire sur l'imprimé (§ 5).

---

## 4. Contrôle des doublons

- `verify_data.py` : ids uniques, **aucun** couple (auteur, titre ce) dupliqué,
  **aucun** texte ce identique ni quasi identique nouveau.
- Comparaison manuelle des incipits contre le catalogue : les deux incipits
  partagés (`нанас йинарг яла хьан` pour № 12 et № 15 de c27) correspondent à
  **deux pièces distinctes du même recueil** (corps de texte différents, second
  vers distinct dans les titres) — avertissement attendu du script, pas un
  doublon.
- 7 doublons Waynakh écartés (§ 1.2) ; `Дашо гӀаргӀулеш` (Waynakh) vérifié
  explicitement = `bisultanov-as-khan-chabaneh-gajga-jucur-ju`.

---

## 5. Points à relire (relecture native souhaitée)

1. Les corrections OCR du § 3.3 (`цхьа`, `жӀаьнаша`, `йинарг`).
2. Les mots conservés du § 3.4, notamment `гомхе`, `безза`, `кхааца`,
   `ХьошалгӀа`, `Вадо везар хӀо` (sens du titre non identifié — titre ru laissé
   en translittération), et la ligne `Хьа барх а лелар ахь йуьцу харцо хӀай`.
3. Les titres traduits (ru/en/fr) : descriptifs, **non relus**.
4. « Сан хьомениг » et « Вадо везар хӀо » : confirmer l'absence d'auteur connu
   (sinon corriger `author` + `AUTHOR_NAMES`).

---

## 6. Vérifications (toutes vertes)

```
npm run generate-index    # index.json 652 -> 674 entrées, ordre conservé
npm run validate-data     # ✅ données cohérentes (1 avertissement préexistant)
npm run check             # ✅ validate-data + eslint + vitest 45/45
npm run format:check      # ✅ prettier
npm run build             # ✅ 767 pages pré-rendues
python3 scripts/verify_data.py   # 0 substitut nouveau ; 10 résiduels =
                          # exactement la ligne de base du commit de départ
                          # (6 poems + 3 prose + 1 index, préexistants)
```

---

## 7. Fichiers modifiés

- `src/data/songs.json` — **+22 fiches** en fin de fichier.
- `src/data/index.json` — régénéré (`npm run generate-index`), jamais édité à la main.
- `src/data/catalog.test.js` — `toBe(652)` → `toBe(674)` (2 occurrences).
- `docs/ajout-folklore-chants-2026-11-29.md` — ce rapport.
- `docs/prompt-recherche-oeuvres.md` — inventaire des sources mis à jour (§ 4.1, § 4.3,
  total en tête).

**Aucun nouvel auteur** : toutes les fiches sont `Халкъан` (transcription
EN/FR déjà dans `src/utils/authorName.js`). Aucun ajout à `AUTHOR_NAMES`.

---

## 8. Retour arrière

```bash
git revert <commit-du-lot>
```

En cas d'ajout manuel ultérieur :

```bash
git checkout HEAD~1 -- src/data/songs.json src/data/index.json src/data/catalog.test.js
```

---

## 9. Suites possibles

- **c457/c471** (Ӏер-дахаран / Безаман эшарш) : longues complaintes restantes —
  comparer soigneusement aux variantes déjà au catalogue avant tout ajout.
- **c521** (Советан заманан фольклор) : ~40 pièces restantes, filtrage
  Staline/Lénine à trancher éditorialement (constat du lot du 2026-11-27).
- **c141** (Берийн фольклор, sections I–XXVIII) : devinettes et formules de jeu —
  relèveraient de `prose.json` ou d'une section à créer.
- **c202** (ХӀетал-металш) : énigmes — hors périmètre chants, matière `prose.json`.
- **Маршо Радио** : pages d'Апти Бисултанов et de ШаӀрани Хасаров restent à
  dépouiller (§ 4.2 du prompt général).
- **Illи héroïques d'Orga** (`c251`–`c421`) : toujours bloqués par la corruption
  de colonne uCoz (constat lot 4 du 2026-11-26).
