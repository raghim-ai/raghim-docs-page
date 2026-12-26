# Exemples d'Intégration

Exemples pratiques et échantillons de code pour l'intégration Raghim AI Entreprise

Remarque : tous les exemples de code de cette page sont du pseudocode illustratif présentant des schémas d’intégration. Aucun SDK officiel n’est publié. Implémentez-les avec la bibliothèque client HTTP de votre choix (par exemple `fetch`, `axios`, `requests`). Les noms de champs indiqués sont représentatifs — vérifiez-les à partir des réponses de l’API de votre déploiement.

Processus d’implémentation : commencer avec cURL -> passer à des wrappers SDK/client -> ajouter les nouvelles tentatives et les délais d’expiration -> ajouter l’observabilité.

## Exemples JavaScript

Exemples d'intégration côté client utilisant JavaScript.

### Client API Basique

```
class RaghimAIClient {
  constructor(apiUrl, token) {
    this.apiUrl = apiUrl;
    this.token = token;
  }

  async uploadDocument(file, collectionName) {
    const formData = new FormData();
    formData.append('files', file);
    formData.append('collection_name', collectionName);

    const response = await fetch(`${this.apiUrl}/documents/upload/background`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.token}` },
      body: formData
    });
    return response.json();  // includes task_id
  }

  async sendQuery(message, collections) {
    const response = await fetch(`${this.apiUrl}/chat/agentic`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message, collections })
    });
    return response.json();
  }
}
```

### Exemple d'Utilisation

```
// Initialize client
const client = new RaghimAIClient('https://<your-domain>/api', 'your-jwt-token');

// Upload document
const file = document.getElementById('file-input').files[0];
const upload = await client.uploadDocument(file, 'my-docs');

// Send query (once processing has finished)
const answer = await client.sendQuery('What is this document about?', ['my-docs']);
console.log(answer.response, answer.sources);
```

## Exemples Python

Exemples d'intégration côté serveur utilisant Python.

### Client Python

```
import requests

class RaghimAIClient:
    def __init__(self, api_url, token):
        self.api_url = api_url
        self.headers = {'Authorization': f'Bearer {token}'}

    def upload_document(self, file_path, collection_name):
        with open(file_path, 'rb') as f:
            response = requests.post(
                f'{self.api_url}/documents/upload/background',
                files={'files': f},
                data={'collection_name': collection_name},
                headers=self.headers
            )
        return response.json()

    def upload_status(self, task_id):
        response = requests.get(
            f'{self.api_url}/documents/upload/status/{task_id}',
            headers=self.headers
        )
        return response.json()

    def send_query(self, message, collections):
        response = requests.post(
            f'{self.api_url}/chat/agentic',
            json={'message': message, 'collections': collections},
            headers=self.headers
        )
        return response.json()
```

### Exemple d'Utilisation

```
# Initialize client
client = RaghimAIClient('https://<your-domain>/api', 'your-jwt-token')

# Upload document
upload = client.upload_document('document.pdf', 'my-docs')
print(client.upload_status(upload['task_id']))

# Send query (once processing has finished)
answer = client.send_query('Summarize this document', ['my-docs'])
print(answer['response'])
```

## Exemples cURL

Exemples d'intégration en ligne de commande utilisant cURL.

### Authentification

```
# Login to get token (form fields, not JSON)
curl -X POST https://<your-domain>/api/token \
  -d "username=your-username" \
  -d "password=your-password"
```

### Téléversement Document

```
# Upload document
curl -X POST https://<your-domain>/api/documents/upload/background \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "files=@document.pdf" \
  -F "collection_name=my-docs"
```

### Envoyer Requête

```
# Send AI query
curl -X POST https://<your-domain>/api/chat/agentic \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What is this document about?",
    "collections": ["my-docs"]
  }'
```

## Intégration Widget

Intégrez les widgets Raghim AI dans vos applications.

### Widget Basique

Chaque widget est généré depuis la page Connections → Website chat, qui produit un extrait d’intégration autonome lié à la configuration de ce widget. Collez-le tel quel dans votre page — aucun script d’initialisation séparé n’est nécessaire.

```
<!-- Illustrative only: paste the generated snippet from Connections -> Website chat -> Get Code -->
<!-- note: "Actual markup is versioned per deployment profile" -->
```

### Widget Style Personnalisé

Le thème, la position, les couleurs et la police se configurent sur la page Connections → Website chat et sont intégrés à l’extrait généré — aucune configuration JavaScript côté client n’est nécessaire.

## Agent Flow Examples

Exemples de déclenchement et de suivi des flux d’agents via l’API REST.

### Déclencher un flux (cURL)

```
# List available flows
curl -X GET https://<your-domain>/api/agent/<flows-list-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Trigger a flow run (streaming SSE response)
curl -X POST https://<your-domain>/api/agent/<flow-run-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "note": "Trigger payload schema available in approved technical onboarding"
  }'
```

### Python — Trigger Flow

```
import requests

api_url = 'https://<your-domain>/api'
headers = {'Authorization': 'Bearer your-jwt-token'}

# Get available flows
flows = requests.get(f'{api_url}/agent/<flows-list-operation>', headers=headers)
flow_list = flows.json()

# Trigger a flow (note: real endpoint path from your deployment)
run_response = requests.post(
    f'{api_url}/agent/<flow-run-operation>',
    json={'note': 'payload per approved integration docs'},
    headers=headers,
    stream=True  # flows return streaming SSE
)
for line in run_response.iter_lines():
    if line:
        print(line.decode('utf-8'))
```

## Voice Interface Examples

Exemples pour les points de terminaison de transcription et de synthèse vocales.

### Transcription vocale (cURL)

```
# Transcribe audio file
curl -X POST https://<your-domain>/api/voice/<transcription-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "audio=@recording.wav" \
  -F "language=en"
```

### Synthèse vocale (cURL)

```
# Synthesise text to audio
curl -X POST https://<your-domain>/api/voice/<synthesis-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "note": "Payload schema available in approved technical onboarding"
  }' \
  --output response.mp3
```

## MCP Tool Examples

Exemples d’utilisation des outils Model Context Protocol configurés dans votre déploiement.

### List Available MCP Tools (cURL)

```
# List configured MCP servers and tools
curl -X GET https://<your-domain>/api/mcp-tools/<list-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Les outils MCP sont appelés au sein des flux d’agents, et non directement via l’API REST publique. Configurez les serveurs MCP dans Connections → Connectors et référencez-les dans la configuration des nœuds de flux.
