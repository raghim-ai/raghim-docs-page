# Guide d'Intégration

Guide d’intégration entreprise de la plateforme d’agents IA Raghim AI

Parcours d’intégration : Authentification d’abord -> Test de l’API -> Intégration par widget ou automatisation -> Validation des événements -> Renforcement pour la production.

## Intégration API

Intégrez le Plateforme d'agents IA entreprise Raghim AI avec vos applications existantes en utilisant notre API REST complète.

### URL de Base

```
https://<your-domain>/api
```

### Authentification

Toutes les requêtes API nécessitent une authentification à l'aide de jetons JWT.

```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Points de Terminaison Communs

#### Gestion de Documents

Télécharger et gérer les documents

#### Traitement IA

Envoyer des requêtes et obtenir des réponses IA

#### Gestion des Utilisateurs

Gérer les utilisateurs et les permissions

#### Analytiques

Accéder aux données d'utilisation et de performance

#### Connecteurs externes

Connexions basées sur OAuth vers des sources cloud et SaaS tierces

#### Facturation

Niveau d'abonnement, solde de crédits et accès au portail de facturation

## Intégration de Widget

Intégrez les widgets de chat Raghim AI directement dans vos applications existantes.

### Intégration de Widget de Base

Chaque widget est généré depuis la page Widgets qui produit un extrait d’intégration autonome lié à la configuration de ce widget. Collez l’extrait dans votre page — aucune initialisation de script séparée n’est nécessaire.

```
<!-- Illustrative only: generated snippet from Widgets -> Embed Code -->
<!-- note: "Actual markup and options are versioned per deployment profile" -->
```

### Style Personnalisé

Le thème, la position et les couleurs du widget se configurent sur la page Widgets et sont intégrés à l’extrait généré — aucune configuration JavaScript côté client n’est nécessaire.

## Authentification

Méthodes d'authentification sécurisées pour l'accès API.

### Authentification par Jeton JWT

```
# Log in (form encoded, not JSON)
curl -X POST https://<your-domain>/api/token \
  -d "username=you@example.com" -d "password=YOUR_PASSWORD"

# Use the returned access_token in subsequent requests
curl https://<your-domain>/api/<collection-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Vérification de l’intégration

Validez votre intégration dans cet ordre :

- Authentifiez-vous et vérifiez le comportement des jetons et des cookies.
- Appelez un point de terminaison en lecture et un en écriture.
- Validez la gestion des erreurs et la stratégie de nouvelle tentative.
- Vérifiez la visibilité dans l’audit et les traces des actions clés.
- Vérifiez que les déclenchements de flux d’agents et les appels d’outils MCP réussissent en préproduction avant de les activer en production.

## Workflow Automation & MCP Integration

Connectez des outils et systèmes externes aux flux d'agents grâce aux connecteurs et au Model Context Protocol (MCP).

### Connecteurs

Les connecteurs se configurent sur la page Connectors . Ils comprennent des connexions OAuth à des services de stockage cloud et des sources de données SaaS tiers, dont les actions sont utilisables dans les flux d’agents.

### MCP Tool Integration

La plateforme prend en charge le Model Context Protocol (MCP) pour connecter des outils, des bases de données et des API externes aux flux d’agents à l’exécution.

#### Configuration des serveurs MCP

Ajoutez des serveurs MCP depuis la page Connectors . Chaque serveur expose un ensemble d’outils appelables dans les nœuds de flux.

#### Connecteur de base de données SQL

Connectez des bases SQL (PostgreSQL, MySQL, Oracle) pour exécuter des flux de requêtes en langage naturel vers SQL dans le moteur d’agents.

#### Liste d’autorisation des outils

Les outils de chaque serveur MCP peuvent être autorisés individuellement afin d’appliquer le principe du moindre privilège dans les flux.

### Agent Flow Triggers

Les flux d’agents peuvent être déclenchés par un appel webhook, selon une planification ou par des événements entrants. Ils prennent en charge les branches conditionnelles, les étapes d’approbation humaine et l’exécution d’outils en plusieurs étapes.

```
# Trigger an agent flow by webhook (illustrative)
# The flow's trigger token in the URL authorizes the call: keep it secret
POST /api/agent/<flow-trigger-operation>/<trigger-token>
Content-Type: application/json

{
  "note": "Trigger payload schema available in approved technical onboarding"
}
```

## Exemples de Code

Exemples pratiques pour les scénarios d'intégration courants.

Remarque : Aucun SDK officiel n’est publié. Utilisez le client HTTP de votre choix. Consultez le [Démarrage rapide de l’API](https://doc.raghim.com/fr/api-quickstart.html) pour les mêmes appels avec `curl`.

### Intégration Python

```
import requests

api_url = 'https://<your-domain>/api'

# Log in
token = requests.post(f'{api_url}/token',
    data={'username': 'you@example.com', 'password': 'YOUR_PASSWORD'}
).json()['access_token']
headers = {'Authorization': f'Bearer {token}'}

# Upload a document (processed in the background)
with open('document.pdf', 'rb') as f:
    upload = requests.post(f'{api_url}/documents/upload/background',
        headers=headers, files={'files': f},
        data={'collection_name': 'my-docs'}).json()

# Once it shows as processed in the app, ask about it
answer = requests.post(f'{api_url}/chat/agentic', headers=headers,
    json={'message': 'Summarize this document',
          'collections': [upload['collection_name']]}).json()
print(answer['response'])
```
