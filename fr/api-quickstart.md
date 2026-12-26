# Démarrage rapide de l’API

Connexion, importation, question : trois appels

Remplacez `https://app.raghim.com` par votre propre hôte si vous êtes en auto-hébergement. Tous les appels ci-dessous sont authentifiés en votre nom et n’accèdent qu’aux données de votre organisation.

## 1. Connectez-vous

Échangez votre nom d’utilisateur et votre mot de passe contre un jeton (encodage formulaire, pas JSON).

```
curl -X POST https://app.raghim.com/api/token \
  -d "username=you@example.com" -d "password=YOUR_PASSWORD"
# {"access_token": "eyJ...", "token_type": "bearer"}
```

Les comptes avec la 2FA activée reçoivent à la place une réponse de type défi et doivent d’abord passer l’étape de vérification supplémentaire. Pour une automatisation de longue durée, utilisez un [jeton d’accès](https://doc.raghim.com/fr/mcp-setup.html) avec le point de terminaison MCP plutôt que de stocker un mot de passe.

## 2. Importez un document

```
curl -X POST https://app.raghim.com/api/documents/upload/background \
  -H "Authorization: Bearer $TOKEN" \
  -F "files=@handbook.pdf" \
  -F "collection_name=my-docs"
```

Le traitement s’exécute en arrière-plan (découpage, embedding). Attendez que le document apparaisse comme traité dans l’application avant de poser des questions à son sujet.

## 3. Posez une question

```
curl -X POST https://app.raghim.com/api/chat/agentic \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"message": "What is our refund policy?", "collections": ["my-docs"]}'
# {"response": "...", "sources": [...]}
```

La réponse est renvoyée dans `response`, avec les passages utilisés dans `sources`.

Vous utilisez Claude, Cursor ou un autre client IA ? Passez-vous de l’API brute et connectez-vous via MCP : [configuration MCP](https://doc.raghim.com/fr/mcp-setup.html).
