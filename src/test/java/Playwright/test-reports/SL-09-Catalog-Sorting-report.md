# Rapport de tests – SL-09 (Tri du catalogue)

**Date d'exécution :** 06/12/2026
**Spec :** `tests/SwagLabs/Catalog-Sorting/SL-09.spec.ts`
**Application :** https://www.saucedemo.com (login `standard_user`)
**Navigateurs :** chromium, Google Chrome (2 projets Playwright)
**Commande :**

```bash
npx playwright test tests/SwagLabs/Catalog-Sorting/SL-09.spec.ts --reporter=list,html
```

## Résumé

| Indicateur       | Valeur |
| ---------------- | ------ |
| Tests (spec)     | 5      |
| Exécutions       | 10     |
| Réussites        | 10     |
| Échecs           | 0      |
| Ignorés          | 0      |
| Durée totale     | 26,3 s |
| Taux de réussite | 100 %  |

## Détail par test

| #    | Test                                                        | chromium | Google Chrome |
| ---- | ----------------------------------------------------------- | -------- | ------------- |
| TC01 | Quatre options de tri et ordre alphabétique par défaut      | ✅ 5,0 s | ✅ 5,7 s      |
| TC02 | Tri des noms par ordre décroissant                          | ✅ 5,7 s | ✅ 6,4 s      |
| TC03 | Tri des prix par ordre croissant                            | ✅ 4,8 s | ✅ 5,4 s      |
| TC04 | Tri des prix par ordre décroissant                          | ✅ 4,5 s | ✅ 4,3 s      |
| TC05 | Comportement du tri après rechargement du catalogue         | ✅ 4,4 s | ✅ 4,8 s      |

## Couverture fonctionnelle validée

- **TC01** – Le sélecteur de tri est visible ; 6 produits affichés ; ordre alphabétique A→Z par défaut
  (`Sauce Labs Backpack` en premier, `Test.allTheThings() T-Shirt (Red)` en dernier).
- **TC02** – Option `za` sélectionnée ; liste strictement inverse de l'ordre A→Z.
- **TC03** – Option `lohi` ; prix au format `$xx.xx` ; premier prix `$7.99`, dernier `$49.99` ;
  ordre des produits conforme à `EXPECTED_NAMES_LOW_TO_HIGH`.
- **TC04** – Option `hilo` ; premier prix `$49.99`, dernier `$7.99` ; ordre des produits conforme
  à `EXPECTED_NAMES_HIGH_TO_LOW`.
- **TC05** – Après rechargement de la page, le tri revient à `az` (A→Z) et non à `za`.

## Artefacts

- Rapport HTML interactif : `playwright-report/index.html`
  (consultable avec `npx playwright show-report`).
- Captures d'écran (une par exécution) : `test-results/<nom-du-test>-<projet>/`.
- Dernier statut d'exécution : `test-results/.last-run.json`.

## Observations

- Aucun test instable : les 10 exécutions sont passées au premier essai (aucun retry).
- TC05 confirme que le tri n'est **pas** persisté après un rechargement du catalogue.
- Deux sorties console (`console.log`) restent dans la spec (noms des produits, premier/dernier
  élément) : utile en local, à supprimer si la sortie CI doit rester propre.
