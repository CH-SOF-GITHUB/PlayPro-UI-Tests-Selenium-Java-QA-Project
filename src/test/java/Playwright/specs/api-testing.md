# Plan de test API — JSONPlaceholder

## Périmètre et point de départ

**Cible :** API publique de démonstration [https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com).
Données fictives, service en lecture/écriture simulée : aucune donnée personnelle, aucune campagne de charge.

**Objectif :** vérifier le contrat de base de l'API REST (statut HTTP, en-têtes, forme du corps JSON) avec le client
`request` de Playwright, sans navigateur.

**Conventions :**

- Un contexte `request` neuf par test (`fullyParallel: true` dans `playwright.config.ts`).
- Assertions via `expect(...)` : statut, en-têtes, type et contenu du corps.
- Aucun identifiant ni jeton requis ; ne pas journaliser de données sensibles.
- Les valeurs de référence ci-dessous ont été relevées sur l'API réelle.

## Scénarios

### API-01 — Récupération d'un billet par identifiant

**État initial :** Aucun état applicatif ; requête isolée.

1. Envoyer `GET /posts/1`.
2. Vérifier le statut HTTP `200`.
3. Vérifier l'en-tête `content-type` contenant `application/json`.
4. Lire le corps JSON et vérifier `id = 1`, `userId = 1`, ainsi qu'un `title` et un `body` non vides.

**Résultat attendu :** La réponse est un JSON valide dont l'identifiant correspond à la ressource demandée ; le statut
et le type de contenu sont conformes. Échouer si le statut diffère de `200`, si le corps n'est pas du JSON ou si un
champ obligatoire est absent ou vide.

**Référence de réponse (extrait) :**

```json
{
  "userId": 1,
  "id": 1,
  "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
  "body": "quia et suscipit ..."
}
```

## Conditions d'exécution et rapport

- Fichier de test : `tests/API-Testing/posts-get.spec.ts`.
- Projet et version de navigateur sans objet pour ce scénario (client HTTP Playwright) ; préciser le projet dans le rapport.
- Consigner les éventuelles indisponibilités du service public plutôt que de les traiter comme des régressions fonctionnelles.
