# SauceDemo — Plan de test UI complet

## Périmètre et point de départ

**Cible :** [https://www.saucedemo.com/](https://www.saucedemo.com/)

**Seed :** `tests/seed.spec.ts`. Son unique action est `page.goto('https://www.saucedemo.com/')`. Chaque scénario ci-dessous démarre de cette navigation dans un contexte navigateur neuf : cookies, session, panier, tri et messages d’erreur sont réinitialisés, sauf lorsque les étapes décrivent explicitement une séquence.

**Objectif :** couvrir l'interface utilisateur de SauceDemo de la connexion jusqu'à la confirmation de commande, y compris les états d’erreur, le menu, la persistance du panier et l’ergonomie de base. Ce plan porte sur le comportement fonctionnel et visuel ; les mesures de temps sont traitées dans `specs/swag-labs-performance.md`.

**Hypothèses à vérifier lors de la première exécution :** les libellés et messages exacts sont indiqués lorsqu’ils sont stables, sinon ils doivent être relevés et consignés plutôt qu’inventés. Les URL sont données à titre indicatif : confirmer la forme réelle (`/inventory.html`, `/item.html?id=…`, `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, `/checkout-complete.html`) au moment de l'exécution.

### Comptes de démonstration

Le mot de passe commun affiché sur la page de connexion est `secret_sauce`. Ne pas journaliser les identifiants dans les rapports.

| Profil | Identifiant | Usage dans ce plan |
| --- | --- | --- |
| Utilisateur nominal | `standard_user` | Tous les parcours fonctionnels nominaux |
| Utilisateur bloqué | `locked_out_user` | Refus de connexion (SL-04) |
| Utilisateur inconnu / mot de passe erroné | valeurs synthétiques | Validation des erreurs (SL-03, SL-04) |
| Rendu dégradé | `problem_user`, `visual_user` | Observations visuelles uniquement (SL-05) |
| Latence / erreurs | `performance_glitch_user`, `error_user` | Observations dédiées (SL-05) |

Les données de commande sont synthétiques (par exemple prénom `Ada`, nom `Test`, code postal `75001`) : aucune donnée personnelle réelle ne doit être saisie ni reportée.

### Cartographie des écrans

| Écran | URL indicative | Éléments clés à contrôler |
| --- | --- | --- |
| Connexion | `/` | Titre `Swag Labs`, champs utilisateur/mot de passe, bouton `Login`, aide à la connexion, conteneur d’erreur |
| Catalogue | `/inventory.html` | Logo, menu, lien panier et badge, sélecteur de tri, grille de produits |
| Fiche produit | `/item.html?id=…` | Nom, description, prix, retour au catalogue, ajout/retrait |
| Panier | `/cart.html` | Lignes d’articles, retrait, `Continue Shopping`, `Checkout` |
| Commande — étape 1 | `/checkout-step-one.html` | Prénom, nom, code postal, `Continue`, `Cancel` |
| Commande — étape 2 | `/checkout-step-two.html` | Récapitulatif, sous-total, taxe, total, `Finish`, `Cancel` |
| Confirmation | `/checkout-complete.html` | Remerciement, message d’expédition, `Back Home` |

### Repères de localisation

Privilégier les attributs stables `data-test` (`username`, `password`, `login-button`, `error`, `add-to-cart-*`, `remove-*`, `shopping-cart-link`, `shopping-cart-badge`, `menu-button`, `inventory-sidebar-link`, `about-sidebar-link`, `logout-sidebar-link`, `reset-sidebar-link`) et les rôles/libellés accessibles. Éviter les classes générées et les XPath absolus. Utiliser les attentes automatiques de Playwright (`expect(...)`) plutôt que des pauses à durée fixe.

### Index des scénarios

| Domaine | Scénarios |
| --- | --- |
| Connexion, erreurs et contrôle d’accès | SL-01 à SL-07 |
| Catalogue et fiches produit | SL-08 à SL-10 |
| Panier | SL-11 à SL-14 |
| Parcours de commande | SL-15 à SL-19 |
| Menu, liens et ergonomie | SL-20 à SL-23 |

## Scénarios

### SL-01 — Chargement et état initial de la page de connexion

**État initial :** Contexte navigateur neuf, aucune interaction préalable.

1. Naviguer vers l’URL du seed.
2. Attendre la fin du rendu, puis relever le titre du document, le titre visible, les champs, le bouton et les textes d’aide affichés.
3. Observer l’état initial sans saisie, puis parcourir les champs au clavier.

**Résultat attendu :** Le titre du document et le logo affichent `Swag Labs` ; les champs utilisateur et mot de passe sont vides, le bouton `Login` est actif, et le bloc d’information sur les comptes autorisés est visible. Aucun message d’erreur, aucune redirection et aucun badge de panier ne sont présents au départ. Échouer si la page est vide, si un champ manque ou si des identifiants sont pré-remplis.

### SL-02 — Connexion avec un compte valide

**État initial :** Page de connexion chargée ; champs vides.

1. Saisir `standard_user` et le mot de passe de démonstration.
2. Cliquer sur `Login`.
3. Observer l’URL finale, l’en-tête et la grille de produits.

**Résultat attendu :** L'utilisateur est redirigé vers le catalogue, l’URL correspond à la page d'inventaire, le logo `Swag Labs` est visible dans l'en-tête et la liste des produits est affichée. Aucun message d'erreur ne subsiste et le panier est vide. Échouer si la connexion échoue, si la page reste sur le formulaire ou si le catalogue est vide.

### SL-03 — Validation des champs obligatoires de la connexion

**État initial :** Page de connexion chargée ; utiliser des valeurs synthétiques.

1. Cliquer sur `Login` sans rien saisir et relever le message affiché.
2. Saisir uniquement le mot de passe, puis soumettre à nouveau.
3. Effacer, saisir uniquement l'identifiant, puis soumettre.
4. Fermer le message d’erreur à l'aide de son bouton de fermeture, puis vérifier qu’il disparaît et qu'une connexion valide redevient possible.

**Résultat attendu :** Trois messages distincts sont affichés dans le conteneur d’erreur, chacun lié au champ manquant (référence connue : `Epic sadface: Username is required` et `Epic sadface: Password is required`). Aucune session n'est créée tant que la validation échoue, et le message peut être fermé sans bloquer le formulaire. Consigner le texte exact et le comportement des champs après erreur. Échouer si l’erreur est absente, identique pour tous les cas ou impossible à fermer.

### SL-04 — Identifiants invalides et utilisateur bloqué

**État initial :** Page de connexion chargée ; contexte neuf pour chaque tentative.

1. Saisir un identifiant inconnu avec le bon mot de passe, puis soumettre.
2. Saisir `standard_user` avec un mot de passe erroné, puis soumettre.
3. Saisir `locked_out_user` avec le mot de passe de démonstration, puis soumettre.
4. Après chaque échec, vérifier qu’aucune session n'est créée en tentant d'accéder directement au catalogue.

**Résultat attendu :** Les identifiants invalides produisent un message d’erreur générique, sans révéler quel champ est incorrect (référence connue : `Epic sadface: Username and password do not match any user in this service`). L'utilisateur bloqué produit un message spécifique (référence connue : `Epic sadface: Sorry, this user has been locked out.`). L’URL reste celle de la connexion et l'accès au catalogue est refusé. Échouer si une combinaison invalide connecte l'utilisateur ou si le message du compte bloqué est absent.

### SL-05 — Profils de démonstration alternatifs et rendu associé

**État initial :** Un contexte propre par profil ; ne pas réutiliser la session du scénario SL-02.

1. Se connecter successivement avec `problem_user`, `visual_user`, `performance_glitch_user` et `error_user`.
2. Pour chaque profil, observer le chargement du catalogue, les images, la lisibilité des libellés et des prix, les latences et tout message d’erreur apparaissant pendant la navigation.
3. Relever les écarts constatés par rapport au profil `standard_user` sans les traiter comme des régressions fonctionnelles.

**Résultat attendu :** La connexion aboutit pour ces profils et le catalogue reste navigable. Les images manquantes ou incohérentes, les défauts visuels, les ralentissements et les erreurs aléatoires sont documentés comme comportements attendus de ces comptes de démonstration. Échouer uniquement en cas d’écran bloqué ou d’erreur empêchant toute interaction. Ne pas utiliser ces profils pour les scénarios fonctionnels nominaux.

### SL-06 — Contrôle d’accès aux pages protégées

**État initial :** Aucune session active.

1. Naviguer directement vers l’inventaire, le panier, une fiche produit et l’étape 1 de la commande.
2. Relever pour chacune d’elles le message affiché et l’URL finale.
3. Dans une seconde exécution, se connecter, se déconnecter via le menu, puis utiliser le bouton « retour » du navigateur.

**Résultat attendu :** Les pages protégées ne montrent jamais leur contenu sans session ; un message d’erreur indique que la page nécessite une connexion (référence connue pour l’inventaire : `Epic sadface: You can only access '/inventory.html' when you are logged in.`). Après déconnexion, le retour navigateur ne restaure pas le catalogue. Échouer si un contenu protégé est visible ou si la session est restaurée par le bouton retour.

### SL-07 — Déconnexion et fin de session

**État initial :** Utilisateur `standard_user` connecté, catalogue affiché.

1. Ouvrir le menu latéral et cliquer sur `Logout`.
2. Vérifier l’URL, l’état du formulaire de connexion et l’absence de badge de panier.
3. Tenter d’accéder à une page protégée par son URL directe.
4. Se reconnecter avec le compte nominal et vérifier le retour au catalogue.

**Résultat attendu :** La déconnexion ramène immédiatement à la page de connexion avec un formulaire vide ; la session est invalidée ; le menu est refermé. Une nouvelle connexion fonctionne normalement. Échouer si des données de la session précédente restent visibles.

### SL-08 — Affichage du catalogue et des informations produit

**État initial :** Utilisateur `standard_user` connecté ; panier vide.

1. Inspecter l’en-tête (logo, bouton de menu, lien panier) et la barre de tri.
2. Parcourir la grille et relevé, pour chaque produit, le nom, la description, le prix, l’image et le bouton d’ajout.
3. Vérifier l’ordre d’affichage par défaut et l’absence de badge de panier.

**Résultat attendu :** Six produits sont présents (référence connue : Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red)), chacun avec un nom, une description, un prix formaté et un bouton `Add to cart`. Le tri par défaut est `Name (A to Z)` et le panier ne porte aucun badge. Consigner les libellés et prix exacts lors de la première exécution. Échouer si un produit manque, si un prix est illisible ou si un bouton d’ajout est absent.

### SL-09 — Tri du catalogue

**État initial :** Catalogue affiché avec le tri par défaut.

1. Ouvrir le sélecteur de tri et relever toutes les options disponibles.
2. Appliquer `Name (Z to A)` et vérifier l’ordre inverse des noms.
3. Appliquer `Price (low to high)`, puis `Price (high to low)`, en vérifiant l’ordre croissant puis décroissant des prix.
4. Revenir à `Name (A to Z)`, recharger la page et observer si le tri est conservé.

**Résultat attendu :** Quatre options sont disponibles ; la liste se réordonne immédiatement après chaque changement et le sélecteur reflète l’option active. Le comportement après rechargement est consigné (persistance ou retour au tri par défaut). Échouer si l’ordre affiché ne correspond pas à l’option choisie ou si la liste reste figée.

### SL-10 — Fiche produit et synchronisation avec le catalogue

**État initial :** Catalogue affiché ; panier vide.

1. Ouvrir la fiche d’un produit en cliquant sur son nom, puis sur son image dans une seconde exécution.
2. Comparer le nom, la description et le prix de la fiche avec ceux de la grille ; vérifier la présence du bouton de retour au catalogue.
3. Ajouter le produit depuis la fiche, vérifier le badge du panier, revenir au catalogue et vérifier que le bouton du produit est devenu `Remove`.
4. Retirer le produit depuis la fiche ou la grille, puis vérifier le badge et l’état du bouton.

**Résultat attendu :** Les données affichées sur la fiche correspondent exactement à celles du catalogue, le retour au catalogue fonctionne, et l’état `Add to cart` / `Remove` est synchronisé entre la fiche et la grille. Échouer en cas de donnée incohérente ou d’état de bouton périmé.

### SL-11 — Ajout, retrait et badge du panier

**État initial :** Catalogue affiché ; panier vide, sans badge.

1. Ajouter un produit et observer le badge du panier ainsi que l’état du bouton du produit.
2. Retirer le produit et observer à nouveau le badge et le bouton.
3. Ajouter de nouveau le même produit.

**Résultat attendu :** Le badge apparaît avec la valeur `1` après l’ajout, disparaît après le retrait, puis réapparaît avec `1`. Le bouton bascule entre `Add to cart` et `Remove` à chaque action, sans ajout en double. Échouer si le badge ne reflète pas le nombre d’articles ou si le bouton ne change pas d’état.

### SL-12 — Plusieurs articles et persistance du panier

**État initial :** Catalogue affiché ; panier vide.

1. Ajouter trois produits distincts depuis la grille et un produit depuis sa fiche.
2. Vérifier que le badge indique quatre articles.
3. Recharger la page, naviguer vers une fiche puis revenir au catalogue, ouvrir le panier puis revenir au catalogue.
4. Retirer un seul article et vérifier le badge et le contenu restant.

**Résultat attendu :** Le nombre d’articles et le contenu du panier persistent à travers les rechargements et les navigations. Le retrait ne concerne que le produit visé et le badge est décrémenté en conséquence. Échouer en cas de perte du panier, de décompte erroné ou d’article fantôme.

### SL-13 — Page panier et transition vers la commande

**État initial :** Panier contenant deux produits distincts.

1. Ouvrir le panier depuis le lien de l’en-tête.
2. Vérifier les lignes d’articles, leurs prix, leurs boutons de retrait et la présence de `Continue Shopping` et `Checkout`.
3. Retirer un article et vérifier la mise à jour de la liste et du badge.
4. Cliquer sur `Continue Shopping`, revenir au catalogue, rouvrir le panier et vérifier le contenu conservé.
5. Cliquer sur `Checkout` et vérifier l’arrivée à l’étape 1.

**Résultat attendu :** Le panier affiche exactement les articles ajoutés, un par ligne, avec des prix lisibles. Les boutons de navigation mènent aux écrans attendus et le checkout n’est accessible qu’avec un panier non vide. Échouer si un article est manquant, dupliqué ou si la navigation est incorrecte.

### SL-14 — Réinitialisation de l’état de l’application

**État initial :** Catalogue affiché ; articles dans le panier et tri modifié.

1. Ouvrir le menu latéral et cliquer sur `Reset App State`.
2. Observer l’état du menu, du badge, des boutons d’ajout et du sélecteur de tri.
3. Recharger la page et vérifier que l’état observé se maintient.

**Résultat attendu :** Le panier est vidé, le badge disparaît, les boutons des produits reviennent à `Add to cart` et le menu se referme. Le catalogue reste affiché ; le comportement du tri après réinitialisation est consigné. Échouer si des articles ou un badge persistent.

### SL-15 — Étape 1 de la commande : champs obligatoires

**État initial :** Panier non vide ; étape 1 de la commande ouverte.

1. Soumettre le formulaire sans rien saisir et relever le message d’erreur.
2. Saisir uniquement le prénom, puis soumettre.
3. Saisir le prénom et le nom, puis soumettre.
4. Fermer le message d’erreur et vérifier qu’il disparaît sans bloquer la saisie.

**Résultat attendu :** Un message est affiché pour chaque champ obligatoire manquant, dans l’ordre prénom, nom, code postal (référence connue : `Error: First Name is required`, `Error: Last Name is required`, `Error: Postal Code is required`). Le passage à l’étape 2 est bloqué tant que les trois champs ne sont pas renseignés. Consigner le texte exact affiché. Échouer si la validation est absente ou si le message correspond au mauvais champ.

### SL-16 — Étape 1 de la commande : saisie valide et valeurs limites

**État initial :** Panier non vide ; étape 1 ouverte.

1. Saisir des valeurs synthétiques pour le prénom, le nom et le code postal, puis cliquer sur `Continue`.
2. Dans des exécutions séparées, essayer des espaces seuls, des espaces autour des valeurs, des caractères non ASCII, une chaîne très longue et des chiffres dans le code postal.
3. Depuis l’étape 1, cliquer sur `Cancel` et vérifier l’état du panier.

**Résultat attendu :** Les valeurs valides mènent à l’étape 2. Les cas limites sont acceptés avec une normalisation visible ou rejetés par un message explicite : le comportement réel est consigné, sans plantage ni perte de la saisie. `Cancel` ramène au panier sans modifier son contenu et sans démarrer la commande. Échouer si l’application plante, si le panier est vidé ou si une étape est atteinte avec des données manifestement invalides.

### SL-17 — Étape 2 de la commande : récapitulatif

**État initial :** Étape 1 validée avec des données synthétiques ; panier contenant au moins deux articles.

1. Inspecter le titre de l’écran, les lignes d’articles, les prix unitaires, les informations de paiement et de livraison, puis le sous-total, la taxe et le total.
2. Vérifier que les articles du récapitulatif correspondent au panier et que les montants affichés sont cohérents entre eux.
3. Cliquer sur `Cancel` et observer la page de destination ainsi que l’état du panier.

**Résultat attendu :** Chaque article du panier apparaît une seule fois ; les montants sont lisibles et le total est cohérent avec le sous-total et la taxe affichés. Les boutons `Finish` et `Cancel` sont actifs. La destination exacte du bouton `Cancel` est consignée et le panier reste intact. Échouer si un article manque, est dupliqué ou si le total est incohérent.

### SL-18 — Confirmation de la commande

**État initial :** Étape 2 affichée avec un récapitulatif valide.

1. Cliquer sur `Finish`.
2. Vérifier l’URL, le titre, le message de remerciement, le message d’expédition et le bouton `Back Home`.
3. Vérifier que le badge du panier est vidé et que les boutons produits sont revenus à `Add to cart`.
4. Cliquer sur `Back Home` et vérifier le retour au catalogue.

**Résultat attendu :** L’écran de confirmation s’affiche avec un message de remerciement et un message d’expédition (texte exact à consigner). Le panier est vidé après la commande et le bouton `Back Home` ramène au catalogue sans erreur. Échouer si la confirmation est absente, si des articles restent dans le panier ou si la navigation est bloquée.

### SL-19 — Accès direct aux étapes de la commande

**État initial :** Contexte neuf, sans panier.

1. Naviguer directement vers l’étape 1, l’étape 2 et l’écran de confirmation.
2. Dans une seconde exécution, constituer un panier puis naviguer directement vers l’étape 2 sans remplir l’étape 1.
3. Relever pour chaque cas le message d’erreur, la redirection éventuelle et l’URL finale.

**Résultat attendu :** Les étapes de commande ne sont pas accessibles hors séquence : un message explicite ou une redirection vers le panier/le catalogue est observé, et aucun récapitulatif ni confirmation n’est affiché sans commande en cours. Échouer si un écran de confirmation peut être affiché sans panier.

### SL-20 — Menu latéral

**État initial :** Catalogue affiché ; menu fermé.

1. Ouvrir le menu via le bouton burger et vérifier la présence de `All Items`, `About`, `Logout` et `Reset App State`.
2. Fermer le menu via son bouton de fermeture et vérifier sa disparition.
3. Depuis une fiche produit ou le panier, utiliser `All Items` pour revenir au catalogue.
4. Activer `About` dans un contexte ou un onglet isolé et vérifier la cible annoncée, sans dépendre du contenu du site tiers.

**Résultat attendu :** Le menu s’ouvre et se ferme de manière fiable ; ses entrées sont visibles et correctement nommées ; `All Items` mène au catalogue et `About` pointe vers le site Sauce Labs. Aucun recouvrement ne bloque l’interface après fermeture. Échouer si le menu reste coincé ou si une entrée est morte.

### SL-21 — Liens de pied de page

**État initial :** Catalogue affiché ; aucun onglet supplémentaire ouvert.

1. Repérer les liens sociaux du pied de page (Twitter/X, Facebook, LinkedIn) et relever leur libellé accessible et leur destination.
2. Vérifier qu’ils s’ouvrent dans un contexte isolé ou un nouvel onglet, conformément à leur comportement prévu.
3. Ouvrir un lien dans un contexte isolé et vérifier la cohérence de l’URL cible, sans valider le contenu du site externe.

**Résultat attendu :** Chaque lien possède une destination valide et un libellé explicite ; la page SauceDemo reste intacte lorsqu’une ouverture dans un nouvel onglet est prévue. Échouer si une destination est vide, incorrecte ou si une navigation dans le même onglet fait perdre l’application.

### SL-22 — Navigation clavier et accessibilité de base

**État initial :** Page de connexion chargée ; focus hors des champs.

1. Parcourir les champs et boutons avec `Tab` et `Shift+Tab`, en observant l’ordre de focus et son indicateur visible.
2. Valider la connexion avec `Entrée` depuis le champ mot de passe, puis déclencher un ajout au panier avec `Entrée` ou `Espace`.
3. Vérifier que les champs possèdent des libellés associés et que les boutons ont un nom accessible, indépendamment de leur couleur ou de leur icône.

**Résultat attendu :** Le parcours clavier permet d’atteindre et d’activer toutes les actions essentielles jusqu’au checkout ; le focus reste visible et ne se retrouve pas piégé. Échouer si une action clé est inatteignable au clavier ou si un contrôle n’a aucun nom accessible.

### SL-23 — Mise en page selon le viewport

**État initial :** Catalogue affiché dans le viewport bureau configuré dans `playwright.config.ts`.

1. Réduire progressivement la largeur de la fenêtre (tablette, puis mobile) en observant l’en-tête, le menu, le tri et la grille.
2. Vérifier l’absence de débordement horizontal masquant un bouton ou un prix.
3. Sur le plus petit viewport retenu, ajouter un article au panier et ouvrir le menu latéral.

**Résultat attendu :** Le contenu reste lisible et les actions restent accessibles à chaque taille, sans chevauchement bloquant. Les points de rupture observés sont consignés. Échouer si un bouton indispensable devient inaccessible.

## Conditions d’exécution et rapport

- Utiliser `standard_user` pour les parcours nominaux ; n’employer les autres profils que dans SL-05 et les scénarios d’erreur dédiés. Un contexte distinct par scénario, y compris avec `fullyParallel: true` dans `playwright.config.ts`.
- Les projets déclarés sont `chromium`, `Microsoft Edge` et `Google Chrome` ; préciser le projet et la version du navigateur dans chaque rapport.
- S’appuyer sur les attentes automatiques de Playwright et sur des conditions explicites (`expect(...)`). Ne pas insérer de pauses à durée fixe pour contourner une instabilité ; signaler l’instabilité observée à la place.
- Consigner lors de la première exécution les libellés, prix, options de tri, messages d’erreur et URL exacts, puis les figer dans les tests générés. Ne pas inventer de texte d’interface.
- Isoler les liens externes dans un contexte séparé et ne pas comparer le rendu des profils dégradés à celui du profil nominal.
- Ne pas saisir ni reporter de données personnelles réelles ; ne pas inclure les identifiants dans les journaux, captures ou traces.
- Pour chaque anomalie, fournir l’identifiant du scénario, le projet/navigateur, l’état initial, les étapes, le résultat observé, le résultat attendu, ainsi que les erreurs console ou réseau et la trace disponibles.
- Ne pas lancer de campagne de charge ou de stress contre le site public ; se référer à `specs/swag-labs-performance.md` pour les mesures de performance.
