# Ajouts du 30 décembre 2026 — 92 poèmes et 6 chants

Le catalogue passe de **799 à 897 œuvres** (570 poèmes, 289 chants, 38 proses).
98 nouvelles fiches portent `date_added` = 2026-12-30 : 92 poèmes et 6 chants
folkloriques. Elles ne contiennent que le texte tchétchène ; les champs `ru`,
`en` et `fr` restent `null`. Aucune fiche antérieure n'a été modifiée.

**Textes bruts conservés :** [`sources-brutes/2026-12-30.json`](../sources-brutes/2026-12-30.json)
(117 pièces relevées : texte tel que trouvé, titre brut, URL et libellé de la
source, date de relevé, décision et motif). Le catalogue est généré par
[`sources-brutes/construire-2026-12-30.py`](../sources-brutes/construire-2026-12-30.py)
relançable sans effet de doublon (les fiches déjà présentes sont ignorées ;
rejouer le script ne fait que régénérer l'archive à l'identique). Les pièces
écartées restent dans l'archive avec leur motif.

Personne ne maîtrisant le tchétchène n'a relu ce lot : voir « Points à relire ».

Un nouvel auteur entre au catalogue et dans `src/utils/authorName.js` :
**Гапур Алиев** (*Gapur Aliyev* / *Gapour Aliev*), 2 poèmes.

## Sources

- **Маршо Радио, онлайн-библиотека** (`radiomarsho.com`, listes `z/17538`,
  `z/17589`, `z/19754`) : 92 poèmes, une page par poème (`/a/<id>.html`).
  Pages consultées via les listes `z/17538?p=9` à `p=18`, `z/17589`, `z/19754`.
- **Орга** (`orga.narod.ru/folklor/`) : 6 chants populaires tirés de
  *Чеченский фольклор (Нохчийн фольклор)*, recueil de Ш. А. Джамбеков, Grozny,
  «Книга», 1991 : [`c490`](https://orga.narod.ru/folklor/c490.htm) (n° 8, 12, 13, 15),
  [`c493`](https://orga.narod.ru/folklor/c493.htm) (n° 17, 25).
  Le n° 16 de `c493` est écarté (incipit OCR ambigu, voir ci-dessous).
- **Нохчалла.com** et **Chelibri** (pages d'auteur / catalogue) : inventoriés et
  dédoublonnés par titre, mais aucun texte individuellement récupéré ce lot
  (titres russes — voir « Pistes restantes »).

## Pièces retenues

La dernière colonne compte les Ӏ (U+04C0) dans le titre, le texte et l'aperçu.
Les chants sans titre portent leur premier vers suivi de « … ».

### ШаӀрани Хасаров (23)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `khasarov-sharani-elpasha-levar` | Элпаша левар | [30827298](https://www.radiomarsho.com/a/30827298.html) | 1999 | 24 |
| `khasarov-sharani-beshah` | Бешахь | [30827295](https://www.radiomarsho.com/a/30827295.html) | 2019 | 26 |
| `khasarov-sharani-akhka` | Аьхка | [30827286](https://www.radiomarsho.com/a/30827286.html) | 1999 | 6 |
| `khasarov-sharani-tappa-tapar` | Таппа-Тапар | [30827282](https://www.radiomarsho.com/a/30827282.html) | 2004 | 20 |
| `khasarov-sharani-khal` | Хьал | [30827281](https://www.radiomarsho.com/a/30827281.html) | 1998 | 15 |
| `khasarov-sharani-zhima-kkhor` | Жима кхор | [30827279](https://www.radiomarsho.com/a/30827279.html) | 1989 | 9 |
| `khasarov-sharani-bieste` | БӀаьсте | [30827277](https://www.radiomarsho.com/a/30827277.html) | 1998 | 7 |
| `khasarov-sharani-chekhka-vadar` | Чехка вадар | [30827276](https://www.radiomarsho.com/a/30827276.html) | 1999 | 16 |
| `khasarov-sharani-dittan-kamel` | Диттан къамел | [30827274](https://www.radiomarsho.com/a/30827274.html) | 1979 | 9 |
| `khasarov-sharani-latte` | Лаьтте | [31038879](https://www.radiomarsho.com/a/31038879.html) | 1983 | 23 |
| `khasarov-sharani-khabar` | Хабар | [30116864](https://www.radiomarsho.com/a/30116864.html) | 2002 | 30 |
| `khasarov-sharani-volla` | Волла | [30116862](https://www.radiomarsho.com/a/30116862.html) | 2012 | 7 |
| `khasarov-sharani-tsa-dina-zulmash` | Ца дина зулмаш тӀетоьттуш... | [30116858](https://www.radiomarsho.com/a/30116858.html) | 2001 | 19 |
| `khasarov-sharani-jaiunan-bezam` | ЖаӀуьнан безам | [30116854](https://www.radiomarsho.com/a/30116854.html) | 1973 | 9 |
| `khasarov-sharani-shirdella-tulgash` | Ширделла тӀулгаш | [30116851](https://www.radiomarsho.com/a/30116851.html) | 1978 | 14 |
| `khasarov-sharani-khqollam` | Кхоллам (КӀантана Ризванна) | [30116848](https://www.radiomarsho.com/a/30116848.html) | 2001 | 18 |
| `khasarov-sharani-marsha-oyla` | Марша Ӏойла | [30116846](https://www.radiomarsho.com/a/30116846.html) | — | 13 |
| `khasarov-sharani-lamnashka` | Лаьмнашка | [30116836](https://www.radiomarsho.com/a/30116836.html) | — | 16 |
| `khasarov-sharani-nuskal-ballada` | Нускал (Баллада) | [30116835](https://www.radiomarsho.com/a/30116835.html) | 1979 | 29 |
| `khasarov-sharani-guyre` | Гуьйре | [30116833](https://www.radiomarsho.com/a/30116833.html) | 1974 | 14 |
| `khasarov-sharani-khonke-dakhar` | Хьонке дахар | [31495720](https://www.radiomarsho.com/a/31495720.html) | 1999 | 14 |
| `khasarov-sharani-stigla-gala` | Стигла-гӀала* | [31495705](https://www.radiomarsho.com/a/31495705.html) | 2019 | 18 |
| `khasarov-sharani-yukha-a` | Юха а | [31038873](https://www.radiomarsho.com/a/31038873.html) | 1999 | 13 |

### Ибрагим Юсупов (16)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `yusupov-ibragim-kerla-luo` | Керла луо | [30081355](https://www.radiomarsho.com/a/30081355.html) | 1973 | 21 |
| `yusupov-ibragim-mel-atta-khollalo-illi` | Мел атта кхоллало илли... | [30081353](https://www.radiomarsho.com/a/30081353.html) | 1978 | 12 |
| `yusupov-ibragim-nitskh-khilarkh-iarshashka-diyla` | Ницкъ хиларх Ӏаьршашка дийла... | [30081350](https://www.radiomarsho.com/a/30081350.html) | 1975 | 4 |
| `yusupov-ibragim-genakh-gin-daymekhkan-dekhnash` | ГӀенах гин суна сайн Даймехкан декхнаш... | [30081348](https://www.radiomarsho.com/a/30081348.html) | 1979 | 15 |
| `yusupov-ibragim-khasha-chuvan-nei` | Хьаша чуван цхьа неӀ тоьу-кх цӀенна... | [30081346](https://www.radiomarsho.com/a/30081346.html) | 1975 | 12 |
| `yusupov-ibragim-darts-dalarkh` | Дарц даларх лекхачу ломахь... | [30081343](https://www.radiomarsho.com/a/30081343.html) | 1975 | 7 |
| `yusupov-ibragim-tsomgash-khulu-dittash` | Цомгаш хуьлу дитташ гурахь... | [30081336](https://www.radiomarsho.com/a/30081336.html) | 1974 | 10 |
| `yusupov-ibragim-doga-iena` | ДогӀа Ӏена, арахь Ӏена догӀа... | [30081334](https://www.radiomarsho.com/a/30081334.html) | 1978 | 24 |
| `yusupov-ibragim-malarchin-makh` | Маларчин мах | [30081333](https://www.radiomarsho.com/a/30081333.html) | 1976 | 6 |
| `yusupov-ibragim-khan-degan-yiysarekh` | Хьан деган йийсарехь веха ИбрахӀим... | [30047734](https://www.radiomarsho.com/a/30047734.html) | 1982 | 18 |
| `yusupov-ibragim-vorkhi-ber` | ВорхӀ бер ду вай цхьана ненан, ворхӀ... | [30047728](https://www.radiomarsho.com/a/30047728.html) | 1978 | 14 |
| `yusupov-ibragim-tskhabolchu-naqqostashka` | Цхьаболчу накъосташка | [30047722](https://www.radiomarsho.com/a/30047722.html) | 1981 | 14 |
| `yusupov-ibragim-dukha-luiysh-volchunga` | Дукха луьйш волчуьнга | [30047709](https://www.radiomarsho.com/a/30047709.html) | — | 6 |
| `yusupov-ibragim-dika-a-von-a` | Дика а, вон а сан кхин хьоьца дац... | [30047686](https://www.radiomarsho.com/a/30047686.html) | 1981 | 18 |
| `yusupov-ibragim-bezaman-kekhat` | Безаман кехат | [30047681](https://www.radiomarsho.com/a/30047681.html) | 1980 | 118 |
| `yusupov-ibragim-sikhallekh-ditsdina-vesetash` | Сихаллехь дицдина весеташ дайн... | [30047677](https://www.radiomarsho.com/a/30047677.html) | 1980 | 23 |

### Мохьмад-Салахь Гадаев (12)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `gadaev-muma-vezharshka` | Муъма вежаршка | [30418490](https://www.radiomarsho.com/a/30418490.html) | — | 22 |
| `gadaev-keglush-stigal-elkhakhara` | Кеглуш, стигал елхахьара... | [30417838](https://www.radiomarsho.com/a/30417838.html) | — | 6 |
| `gadaev-bodanakh-etta-yu-buysa` | Боданах етта ю буьйса... | [30417822](https://www.radiomarsho.com/a/30417822.html) | — | 1 |
| `gadaev-markazhan-mur` | МаьркӀажан мур | [30393294](https://www.radiomarsho.com/a/30393294.html) | — | 16 |
| `gadaev-t-e` | Т-е | [30391069](https://www.radiomarsho.com/a/30391069.html) | — | 8 |
| `gadaev-genara-kekhat` | Генара кехат | [30389357](https://www.radiomarsho.com/a/30389357.html) | — | 20 |
| `gadaev-b-te` | Б-те | [30388990](https://www.radiomarsho.com/a/30388990.html) | — | 20 |
| `gadaev-shi-laam` | Ши лаам | [30388916](https://www.radiomarsho.com/a/30388916.html) | — | 5 |
| `gadaev-khegar` | Хьегар | [30374769](https://www.radiomarsho.com/a/30374769.html) | — | 15 |
| `gadaev-veshega` | Вешега | [30251863](https://www.radiomarsho.com/a/30251863.html) | — | 25 |
| `gadaev-ortsara-giov` | Орцара гӀов | [30244391](https://www.radiomarsho.com/a/30244391.html) | — | 36 |
| `gadaev-daymakhke-satissar` | Даймахке сатийсар | [30244221](https://www.radiomarsho.com/a/30244221.html) | — | 25 |

### Юсуп Яралиев (12)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `yaraliev-yusup-chachchar-shovda` | Чахчар-шовда | [30207816](https://www.radiomarsho.com/a/30207816.html) | — | 8 |
| `yaraliev-yusup-ianan-malkh` | Ӏаьнан малх | [30207811](https://www.radiomarsho.com/a/30207811.html) | — | 11 |
| `yaraliev-yusup-dakharan-khi` | Дахаран хи | [30207809](https://www.radiomarsho.com/a/30207809.html) | — | 2 |
| `yaraliev-yusup-illi-du-nur-du-i` | Илли ду, нур ду и... | [30207808](https://www.radiomarsho.com/a/30207808.html) | — | 1 |
| `yaraliev-yusup-san-korakh` | Сан корах чухьоьжу... | [30207806](https://www.radiomarsho.com/a/30207806.html) | — | 13 |
| `yaraliev-yusup-as-dinchou-a-dan-dezachou-a` | Ас динчу а, дан дезачу а... | [30207802](https://www.radiomarsho.com/a/30207802.html) | — | 2 |
| `yaraliev-yusup-nekhan-amal` | Некъан амал | [30207801](https://www.radiomarsho.com/a/30207801.html) | — | 8 |
| `yaraliev-yusup-darts` | Дарц | [30207796](https://www.radiomarsho.com/a/30207796.html) | — | 7 |
| `yaraliev-yusup-alaza-disinar` | Алаза дисинарг... | [30207794](https://www.radiomarsho.com/a/30207794.html) | — | 2 |
| `yaraliev-yusup-dakharan-elpash` | Дахаран элпаш | [30207789](https://www.radiomarsho.com/a/30207789.html) | — | 11 |
| `yaraliev-yusup-kad` | Кад | [30207785](https://www.radiomarsho.com/a/30207785.html) | — | 18 |
| `yaraliev-yusup-sedarchiy-buiysanna` | Седарчийн буьйсанна | [30207780](https://www.radiomarsho.com/a/30207780.html) | — | 19 |

### Сулейманов Юсуп (9)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `suleymanov-yusup-ozdalla` | Оьздалла | [30875903](https://www.radiomarsho.com/a/30875903.html) | — | 4 |
| `suleymanov-yusup-vedanan-giap` | Веданан гӀап | [30875900](https://www.radiomarsho.com/a/30875900.html) | 1984 | 15 |
| `suleymanov-yusup-oylaniyn-khettarsh` | Ойланийн хеттарш | [30875897](https://www.radiomarsho.com/a/30875897.html) | — | 10 |
| `suleymanov-yusup-daymakhke` | Даймахке | [30875894](https://www.radiomarsho.com/a/30875894.html) | 1959 | 0 |
| `suleymanov-yusup-as-tsunna-nek-lur-bu` | Ас цунна некъ лур бу | [30875891](https://www.radiomarsho.com/a/30875891.html) | — | 15 |
| `suleymanov-yusup-akhke` | Аьхке | [30875887](https://www.radiomarsho.com/a/30875887.html) | 1961 | 11 |
| `suleymanov-yusup-dosh` | Дош | [30875885](https://www.radiomarsho.com/a/30875885.html) | — | 12 |
| `suleymanov-yusup-tiynallekh-oylanash-2` | Тийналлехь ойланаш-2 | [30970511](https://www.radiomarsho.com/a/30970511.html) | — | 43 |
| `suleymanov-yusup-tiynallekh-oylanash` | Тийналлехь ойланаш | [30880605](https://www.radiomarsho.com/a/30880605.html) | — | 88 |

### Бана Гайтукаева (5)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `gaitukaeva-barkalla-khuna` | Баркалла хьуна... | [30315882](https://www.radiomarsho.com/a/30315882.html) | — | 3 |
| `gaitukaeva-so-kkhorush-lelashakh` | Со кхоьруш лелашехь... | [30315851](https://www.radiomarsho.com/a/30315851.html) | — | 53 |
| `gaitukaeva-so-tsa-tesha` | Со ца теша... | [30315846](https://www.radiomarsho.com/a/30315846.html) | — | 9 |
| `gaitukaeva-malkh-sikhikkhina` | Малх сихъиккхина... | [30315844](https://www.radiomarsho.com/a/30315844.html) | — | 14 |
| `gaitukaeva-bana-tesha-so` | Теша со... | [29817002](https://www.radiomarsho.com/a/29817002.html) | — | 8 |

### Ильман Юсупов (4)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `yusupov-ilman-kho-vina-de` | Хьо вина де (вешин ИбрахӀиман безамна) | [30686507](https://www.radiomarsho.com/a/30686507.html) | 1982 | 40 |
| `yusupov-ilman-duenenan-giovgianan` | Дуьненан гӀовгӀанан... | [29726547](https://www.radiomarsho.com/a/29726547.html) | — | 15 |
| `yusupov-ilman-yazdarche` | Яздарче | [29726542](https://www.radiomarsho.com/a/29726542.html) | — | 14 |
| `yusupov-ilman-lustachu-dogano` | Луьстачу догӀано... | [29726538](https://www.radiomarsho.com/a/29726538.html) | — | 27 |

### СаьӀид Гацаев (4)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `gatsaev-yishiga` | Йишига. | [30391325](https://www.radiomarsho.com/a/30391325.html) | — | 17 |
| `gatsaev-alakha-degasta` | Алахьа, ДегӀаста... | [30391323](https://www.radiomarsho.com/a/30391323.html) | — | 17 |
| `gatsaev-ush-vayna-tsa-lattta` | Уьш вайна ца лаьтта... | [29817006](https://www.radiomarsho.com/a/29817006.html) | — | 18 |
| `gatsaev-khiila-nokhchiyn-kant` | Хийла нохчийн кӀант... | [27417157](https://www.radiomarsho.com/a/27417157.html) | — | 20 |

### Раиса Ахматова (2)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `akhmatova-kho-soga-khezhalakh` | Хьо соьга хьежалахь | [30315829](https://www.radiomarsho.com/a/30315829.html) | — | 13 |
| `akhmatova-raisa-khuur-dats-khollamo` | Хуур дац кхолламо хӀун кечдо вайна... | [29817007](https://www.radiomarsho.com/a/29817007.html) | — | 9 |

### Гапур Алиев (2)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `aliev-gapur-deno-dentsa` | Дено-денца даг тӀе язлуш... | [29817023](https://www.radiomarsho.com/a/29817023.html) | — | 16 |
| `aliev-gapur-khala-a-atta-a` | Хала а, атта а... | [29817020](https://www.radiomarsho.com/a/29817020.html) | — | 12 |

### Шаид Рашидов (1)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `rashidov-sayn-degan-korgeneh-khulyna-kho` | Сайн деган кӀоргенехь хьулйина хьо | [30362447](https://www.radiomarsho.com/a/30362447.html) | — | 10 |

### Шайхи Арсанукаев (1)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `arsanukaev-nenan-doa` | Ненан доӀа | [30315840](https://www.radiomarsho.com/a/30315840.html) | — | 16 |

### Зелимхан Яндарбиев (1)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `yandarbiev-ka-yagosh` | Ка ягош, шедан кхаж къевлина... | [29817008](https://www.radiomarsho.com/a/29817008.html) | — | 1 |

### Халкъан (6)

| Identifiant | Titre | Page source | Année | Ӏ |
| --- | --- | --- | --- | ---: |
| `folk-satiran-eshar-dog-dakha-tsa-dezara` | Дог даха ца дезара… | [c490](https://orga.narod.ru/folklor/c490.htm) | — | 6 |
| `folk-satiran-eshar-tskha-she-kuyina-maig` | Цхьа ше хиллал куйна маьӀиг… | [c490](https://orga.narod.ru/folklor/c490.htm) | — | 3 |
| `folk-satiran-eshar-mushal-dekha-chimchargia` | Муьшал деха чимчаргӀа… | [c490](https://orga.narod.ru/folklor/c490.htm) | — | 3 |
| `folk-satiran-eshar-khin-ma-voellakh-thoga` | Кхин ма воьллахь тхоьга… | [c490](https://orga.narod.ru/folklor/c490.htm) | — | 0 |
| `folk-khelkharan-eshar-luurig-khulda-gatana` | Луъург хуьлда, гатана гали… | [c493](https://orga.narod.ru/folklor/c493.htm) | — | 10 |
| `folk-khelkharan-eshar-tokhal-kuygash` | Тохал куьйгаш, ла-ла-ла… | [c493](https://orga.narod.ru/folklor/c493.htm) | — | 5 |


## Palotchka

- Les sources écrivent `1` (Орга, Маршо), `I` latin (Маршо Радио) ou `ӏ`
  U+04CF (pages anciennes). Tout substitut collé à une lettre cyrillique —
  y compris des **lettres latines homoglyphes mêlées à du cyrillique dans un
  même mot** — est devenu **Ӏ U+04C0** : 1 549 occurrences dans les 98 fiches
  (titre + texte + aperçu).
- Aucun `ӏ` U+04CF, `1`, `I`, `l`, `|` ou `І` collé à du cyrillique ne reste
  dans les nouvelles fiches (contrôle par `scripts/verify_data.py` : 0 substitut
  résiduel dans `poems.json`, `songs.json` et `index.json` ; les 3 résidus
  restants sont antérieurs, dans `prose.json`).
- Le vrai nombre d'une année (`I975` lu « 1975 » reste dans le texte brut ; dans
  le catalogue il est rendu « 1975 ») et les accents latins égarés d'une page
  («догIà», «дòгIу», «тèша» — `yusupov-ilman-lustachu-dogano`) sont conservés tels
  quels dans le texte brut d'archive ; seul le substitut de palotchka adjacent
  au cyrillique a été normalisé dans la fiche.

## Autres normalisations

- **Mise en page** : vers coupés par le HTML ressoudés, espaces parasites retirés,
  séparateurs d'espacement HTML transformés en sauts de ligne. Маршо Радио affiche
  chaque vers dans son propre paragraphe : la division en strophes est reconstituée
  quand la page ne la donne pas (séparateurs `***` conservés comme ruptures).
- **Signatures datées hors texte** (convention du catalogue) : les signatures
  d'auteur datées en fin de page («Ш. Хасаров, 1999 шо.») sont **hors du corps** ;
  l'année est versée dans `year_written` et la ligne brute est conservée dans
  l'archive (`sources-brutes/2026-12-30.json`, champ `annee_vue_sur_page`).
- **Titres** : les titres russes entre parenthèses quand la page en donne un
  («Хабар (Рассказ)») sont gardés hors du titre tchétchène ; l'indication
  «(сонет)» de `yusupov-ilman-yazdarche` est conservée dans le corps, pas dans
  le titre. Les titres d'incipit suivent la convention des lots précédents
  (premier vers + « … »).
- **Coquilles / graphies douteuses laissées telles quelles** (voir « Points à
  relire ») : agglutinations et ponctuation de la page d'origine conservées
  («Бохуш,аш», «ГӀаьттинаъ»).

## Dédoublonnage

Contrôles : identifiants, couples auteur-titre, premiers vers, textes entiers
(stricte identité) et similarité (`scripts/verify_data.py`, mode strict et `--ci`).
Huit fiches initialement générées ont été **retirées** après détection, et six
autres pièces ont été écartées avant génération ; toutes restent en archive brute
avec motif (voir « Pièces écartées »). Après retrait, `verify_data.py` ne signale
plus aucun texte strictement identique ; subsistent des collisions d'incipit
documentées et légitimes :

| Incipit partagé | Fiches | Pourquoi ce ne sont pas des doublons |
| --- | --- | --- |
| «1» (partie numérotée) | `bisultanov-caevzarg` (ancien), `gadaev-veshega`, `yusupov-ibragim-kerla-luo`, `yusupov-ibragim-bezaman-kekhat` | « 1. » est un numéro de partie interne, pas le premier vers |
| «Даймохк» | `gatsaev-daimokhk`, `tsaldaeva-daymohk` | un mot d'ouverture, textes différents |
| «Эпиграмма» | `yusupov-ibragim-dukha-luiysh-volchunga`, `yusupov-ibragim-malarchin-makh` | sous-titre de genre d'épigrammes distinctes |
| «Ва сарахь суьйренца бузучу малхаца» | `illi-anzoran-zaza`, `illi-evtarkhoin-akhmad`, `illi-zherochun-guirzhiin` | formule d'ouverture commune du répertoire des illi (antérieur au lot) |
| «i» | `illi-ela-musosta-surkho`, `illi-evtarkhoin-akhmad` | incipit tronqué d'un chant ancien (antérieur au lot) |

Paire quasi identique préexistante (non touchée) : `arsanukaev-barkalla-adamash` /
`arsanukaev-khekharkho`.

## Pièces écartées

117 pièces relevées au total : **98 ajoutées** (92 poèmes, 6 chants) et
**19 écartées** (10 poèmes, 1 chant, 8 proses). Détail et motifs dans
`sources-brutes/2026-12-30.json` (`decision` / `decision_raison`).

- `suleymanov-yusup-dosh-bis-30874424` (poem) — Doublon exact de la page 30875885 (même texte, substituts '1' au lieu de 'I'). Un seul des deux versé au catalogue.
- `aydamirova-mashar-zamanan-illi` (prose) — Texte en prose (récit lyrique sur un vieil homme et son ismik pandar), pas un poème ni un chant : hors périmètre de la session. Piste pour prose.json, non transcrite intégralement.
- `gatsaev-bieste-khechi` (poem) — Doublon-variante détecté après génération : même poème que « gatsaev-iuyre » catalogué (Маршо /a/30451423.html, lot 2026-12-22) — la page /a/27396731.html le republie sous le titre « БӀаьсте кхечи... » avec des différenc
- `sulaev-mokhmad-khun-nitsk-bu` (poem) — Attribution ambiguë : la page nomme «Мохьмад Сулаев» (index z/17636), sans patronymique ; le catalogue connaît «Магомет Сулаев» (1920–1992). Même réserve que le lot 2026-11-26 lot 3 («ДоӀа» écarté). Écarté du catalogue, 
- `petirova-sinoy-n-mokh` (prose) — Conte en prose traduit par Петимат Петирова (page «pistes restantes» du lot 2026-12-22 résolue) : hors périmètre poèmes/chants. Piste prose.json future.
- `petirova-khekale-dosh` (prose) — Conte en prose traduit par Петимат Петирова (page «pistes restantes» du lot 2026-12-22 résolue) : hors périmètre poèmes/chants. Piste prose.json future.
- `folk-khelkharan-eshar-16-xie-mesash` (song) — Incipit OCR ambigu («XIe» : substituts latins/cyrilliques indécidables sans l'imprimé) — même réserve que les lots précédents. Écarté du catalogue, texte conservé en brut pour relecture sur l'imprimé.
- `borz-tskhogal-niana` (prose) — Conte animalier en prose (без автора указано) — règle «фольклор → chanson uniquement» des lots précédents ; hors périmètre poèmes/chants. Conservé en brut pour piste documentée.
- `elderkhanova-zaynap-khalkhara-ya-tiakhkhara-may` (prose) — Essai en prose (ойланаш), pas un poème — hors périmètre poèmes/chants. Conservé en brut.
- `elderkhanova-zaynap-deqala-khilliy` (prose) — Essai en prose («ойланаш» — réflexions), hors périmètre poèmes/chants. Conservé en brut ; texte long coupé sur la page (2 chunks, dernier chunk non récupéré — l’entrée brute se termine comme la page).
- `elderkhanova-zaynap-ekh` (prose) — Récit/histoire courte en prose — hors périmètre poèmes/chants (bien qu’«Эхь» croise un titre folklorique catalogué, voir rapport). Conservé en brut.
- `elderkhanova-zaynap-da-deqalvan-yogu` (prose) — Essai en prose — hors périmètre poèmes/chants. Conservé en brut.
- `suleymanov-yusup-nokhchiichoene` (poem) — Doublon détecté par scripts/verify_data.py après génération : texte déjà catalogué sous l'id « suleymanov-yusup-nokhchiychone » — fiche retirée du catalogue, brute conservée en archive.
- `gatsaev-said-stogalla` (poem) — Doublon détecté par scripts/verify_data.py après génération : texte déjà catalogué sous l'id « gatsaev-stogalla » — fiche retirée du catalogue, brute conservée en archive.
- `gatsaev-said-khaza-khulu` (poem) — Doublon détecté par scripts/verify_data.py après génération : texte déjà catalogué sous l'id « gatsaev-khaza-khuelu » — fiche retirée du catalogue, brute conservée en archive.
- `gatsaev-said-so-vukha-vogur-vu` (poem) — Doublon détecté par scripts/verify_data.py après génération : texte déjà catalogué sous l'id « gatsaev-reviendrai » — fiche retirée du catalogue, brute conservée en archive.
- `yusupov-ibragim-san-illesh-dissalash` (poem) — Doublon détecté par scripts/verify_data.py après génération : texte déjà catalogué sous l'id « yusupov-san-illesh-nokhchiykhoh-dissalash » — fiche retirée du catalogue, brute conservée en archive.
- `yandarbiev-san-pachkhe` (poem) — Doublon détecté par scripts/verify_data.py après génération : texte déjà catalogué sous l'id « yandarbiev-san-pachkhe-yu » — fiche retirée du catalogue, brute conservée en archive.
- `yandarbiev-mellasha-gushlakhe` (poem) — Doublon-variante détecté après génération (verify_data.py : premier vers partagé, ratio 0,977) : même poème que « yandarbiev-singattam » « Сингаттам » catalogué (Teptar, lot 2026-08-29) ; la page Маршо /a/29726527.html l

## Points à relire

Personne ne maîtrisant le tchétchène n'a relu ce lot. Contrôle prioritaire sur
l'imprimé / la page source :

- **Ибрагим Юсупов** (16 pièces, 1973–1982) : signatures datées hors texte ;
  graphies de la page laissées («I975» dans le brut, «Бохуш,аш»,
  agglutinations). Deux épigrammes sous le même sous-titre «Эпиграмма».
- **Ильман Юсупов** — `yusupov-ilman-lustachu-dogano` : accents latins égarés
  sur la page («догIà», «дòгIу», «тèша») conservés dans le brut ; à vérifier.
  `yusupov-ilman-yazdarche` : sonnet, «(сонет)» hors titre.
- **Яндарбиев, «Меллаша гӀушлакхе баьлла…»** : écarté comme doublon-variante de
  `yandarbiev-singattam` («Сингаттам», Teptar) — similarité 0,977, différences
  orthographiques mineures ; vérifier sur l'imprimé si deux rédactions distinctes.
- **Гацаев, «БӀаьсте кхечи…»** (`/a/27396731.html`) : écarté comme variante de
  `gatsaev-iuyre` («Ӏуьйре», `/a/30451423.html`, lot du 22 décembre) — mêmes
  29 vers, ponctuation seule différente.
- **Элдин Микаил, «Суна хьо оьшу»** (`/a/29726534.html`) : prose lyrique
  (note de bas de page, séparateur de paragraphes) — non entrée, piste prose.
  Forme d'auteur au catalogue : «Микаил Исин Элдин ».
- **Хасаров** : `year_written` suit la signature de page quand elle existe,
  sinon `null` ; ne pas confondre `khasarov-sharani-yukha-a` (1999) avec
  `gatsaev-yukha-a`.
- **Сулейманов, «ТӀийн аьллехь ойланаш»** : deux pièces proches cataloguées
  (`suleymanov-yusup-tiynallekh-oylanash` et `…-oylanash-2`), pages distinctes.
- **Орга** : «1» de la source devenu Ӏ partout où collé au cyrillique ;
  le vrai chiffre conservé quand isolé. Le n° 16 de `c493` («XIe…») reste
  indécidable sans l'imprimé de Джамбеков (1991).

## Pistes restantes

- **Маршо Радио, `z/17538?p=18`** (non encore récupérées individuellement) :
  Микаил Элдин — «ГӀан» (`29675631`), «Гуьйренан мукъам» (`29675626`),
  «Йист йоцу мӀаьрго» (`29598239`), «Орам хадийна синтар» (`29598235`) ;
  Зайнап Эльдерханова — «Яхъелла Херо» (`29525482`) ; «Хьонке дахана бераш
  (туьйра)» (`29637008`, conte — prose probable) ; Мамакаев — «Зама»
  (`29726525`, titre déjà au catalogue : `mokhmad-mamakaev-zama`,
  `gaytukaeva-zama` — vérifier le premier vers avant tout ajout).
- **Маршо Радио, autres listes** : `z/17538?p=14` — Хасаров «ТӀеман мукъамаш»
  (`30116843`, titre déjà catalogué : contrôle du premier vers requis) ;
  `z/17538?p=9` — Ахьмад Сулейманов (`30544145/39/38`), Гацаев
  (`30451431/29/28/24/23/20/16`, à recroiser avec le lot du 22 décembre) ;
  `z/17538?p=10` — `30395210` (Даймохк, prose probable) ;
  `z/17589` — pages `31495718/09/14`, `31041960/56/54/51` non vérifiées.
- **Textes longs en prose / poèmes longs** (pages lues, non transcrits
  intégralement — ne pas transcrire partiellement) : Мамакаев «Нохчийн
  лаьмнашкахь» (`29986421`) ; Саидов «Ши бералла» (`29981005`) ; Бексултанов
  «Эладита» (`29958469`), «Стигала тӀай» (`29933284`), «Генара зурма…»
  (`29821330`), «Ирча Iуьйре» (`29756669`, prose) ; Элдин «Суна хьо оьшу»
  (`29726534`, prose lyrique).
- **Нохчалла.com** (titres russes, dédoublonnage par titre requis avant
  récupération individuelle) : Алла Дудаева (`457` Клич предков, `458` Россия,
  `459` Молитва, `460` 1989, `462` Лев и шакалы, `463` 1990, `464` Исповедь) ;
  Мансур Дагаев (`670` Рассказ старца, `674` Рассказ брата, `676` Встреча,
  `680` Письмо, `714` Прости мой друг) ; Зелимхан Мусаев (`535`–`543`, dont
  traductions — à croiser avec les originaux tchétchènes).
- **Chelibri** (`chelibri.ru/writings`) : pièces non vérifiées n° 2 (Борз),
  3 (ГӀиллакх), 4 (Димаев Али), 6 (Арсанукаев «Ненан Мотт»), 8 (Рузба),
  9 (Абдуллаев Леча), 10 (Хьехархо), 11 (Йайна шаьлта), 14 (Бисултанов).
- **Орга** : [`c141`](https://orga.narod.ru/folklor/c141.htm) (morceaux 1–3 non
  récupérés) ; `c209` surtout des proverbes. Ne jamais ajouter de chant
  glorifiant Staline (décision éditoriale du 22 décembre 2026).
- **Autres sources** : Стихи.ру / Проза.ру ; Waynakh Online ; mon95.ru ;
  umarlavina.narod.ru ; Даймохк (Гацаев, [archives/2861](https://daymohk-gazet.ru/archives/2861)) ;
  Магомет Сулаев, [«Лаьмнаша ца дицдо»](https://coollib.net/b/649764-magomet-abuevich-sulaev-lamnasha-tsa-ditsdo/read)
  (attribution ambiguë — voir pièce écartée `sulaev-mokhmad-khun-nitsk-bu`).

## Vérifications

- `npm run generate-index` : 897 entrées (570 poèmes, 289 chants, 38 proses),
  `ce` = 750. Index régénéré, jamais édité à la main.
- `npm run validate-data` : ✅ données cohérentes (un seul avertissement
  préexistant `mokhmad-mamakaev-hazachu-yoi-tulg`).
- `npm run test` : **303 tests réussis**, dont 99 dans
  `src/data/ajout-2026-12-30.test.js` (98 fiches + comptage du lot).
  Deux suites React anciennes échouent à l'exécution pour une cause
  indépendante du lot : `src/hooks/useSearch.test.js` et
  `src/pages/PoemDetail.test.jsx` (`ReactCurrentDispatcher` — écart de
  versions react 19 / react-dom 18 au niveau du `package-lock` du dépôt,
  présent avant le lot ; aucun fichier de code touché par ce lot).
- `npm run lint` et `npm run format:check` : réussis.
- `npm run build` + `npm run check:seo` : réussis (994 pages HTML pré-rendues, routes vérifiées par `check:seo`).
- `python3 scripts/verify_data.py` (strict) : sortie 1 avant comme après, pour
  les **3 mêmes résidus anciens** de `mokhmad-mamakaev-hazachu-yoi-tulg` ;
  en mode `--ci` : sortie 0 (« 3 passage(s) en attente de relecture, aucun
  autre écart »). 0 substitut résiduel dans le lot.
- `public/llms.txt` : compteurs mis à jour (897 œuvres ; `ce` 750 ; 91 auteurs
  nommés + 298 folklore `Халкъан`).
- Dépendances installées ponctuellement pour les tests
  (`npm install --legacy-peer-deps`, conflit de pairs préexistant
  eslint 9 / `@eslint/js` 10) ; `package-lock.json` restauré ensuite
  (`git checkout`) — aucun changement de dépendance dans le lot.

## Retour arrière

Après un commit dédié : `git revert <commit-du-lot>`. Avant commit : restaurer
`src/data/poems.json`, `songs.json`, `index.json`, `src/utils/authorName.js`,
`public/llms.txt`, supprimer ce rapport, le test dédié
(`src/data/ajout-2026-12-30.test.js`) et le dossier `sources-brutes/`
(ou le conserver : il est sans effet sur le catalogue tant que le constructeur
n'est pas relancé).
