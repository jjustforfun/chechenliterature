# Relecture de Хазачу йоьӀан тӀулг

Le contrôle Python signale trois occurrences dans `text.ce` de `mokhmad-mamakaev-hazachu-yoi-tulg`. Les formes à vérifier sont `xlонс`, `yьсrarlан` et `rlонах`. D’autres mélanges latin/cyrillique, dont `perӀа` et `yrrаре`, justifient une relecture du même passage.

La transcription publiée par Radio Marsho contient elle aussi des suites mixtes, par exemple `rla-буц`. Elle identifie l’œuvre mais ne permet pas de trancher ces graphies. Une édition originale ou un fac-similé lisible doit servir à la comparaison. [Notice et transcription de Radio Marsho](https://www.radiomarsho.com/a/27632809.html)

## Repères dans le texte

Les lignes sont comptées à partir de 1 dans la valeur décodée de `text.ce`, lignes vides comprises. Les formes sont reproduites sans correction.

| Ligne | Forme signalée par le contrôle Python |
|---|---|
| 27 | `xlонс` |
| 33 | `yьсrarlан` |
| 45 | `rlонах` |

Autres formes contenant des lettres latines à examiner lors de la comparaison avec l’édition imprimée.

| Ligne | Formes |
|---|---|
| 26 | `rla-буц`, `perӀа` |
| 29–31 | `yrrаре`, `Кху-a-кх`, `Iaxap-м` |
| 35 et 57 | `xlapa` |
| 36 | `rle` |
| 53 | `тӀyлге` |

Le texte et l’index sont conservés tels quels. Le contrôle strict échoue sur les trois occurrences de la première table. Avec `--ci`, chacune donne lieu à un avertissement une seule fois, pour cette œuvre, ce champ et cet extrait précis. Une occurrence supplémentaire déclenche un échec.

Après vérification, consigner ici la référence de l’édition, la page et chaque graphie avant et après correction. Retirer les exceptions correspondantes de `PENDING_REVIEW` dans `scripts/verify_data.py`, ajuster les tests associés puis régénérer et contrôler l’index. Une fois les trois passages résolus, rétablir la commande stricte dans le workflow.
