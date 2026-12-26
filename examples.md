# Integration Examples

Practical examples and code samples for Raghim AI Enterprise integration

Note: All code examples on this page are illustrative pseudocode demonstrating integration patterns. No official SDK is published. Implement using your preferred HTTP client library (e.g. `fetch`, `axios`, `requests`). Field names shown are representative — validate against your deployment's API responses.

Implementation Flow: Start with cURL -> move to SDK/client wrappers -> add retries/timeouts -> add observability.

## JavaScript Examples

Client-side integration examples using JavaScript.

### Basic API Client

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

### Usage Example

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

## Python Examples

Server-side integration examples using Python.

### Python Client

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

### Usage Example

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

## cURL Examples

Command-line integration examples using cURL.

### Authentication

```
# Login to get token (form fields, not JSON)
curl -X POST https://<your-domain>/api/token \
  -d "username=your-username" \
  -d "password=your-password"
```

### Document Upload

```
# Upload document
curl -X POST https://<your-domain>/api/documents/upload/background \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "files=@document.pdf" \
  -F "collection_name=my-docs"
```

### Send Query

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

## Widget Integration

Embed Raghim AI widgets in your applications.

### Basic Widget

Each widget is generated from the Connections → Website chat page, which produces a self-contained embed snippet keyed to that widget's configuration. Paste the generated snippet into your page as-is — no separate initialization script is required.

```
<!-- Illustrative only: paste the generated snippet from Connections -> Website chat -> Get Code -->
<!-- note: "Actual markup is versioned per deployment profile" -->
```

### Custom Styled Widget

Theme, position, colors, and font are configured in the Connections → Website chat page and are baked into the generated embed snippet — no client-side JavaScript configuration is needed.

## Agent Flow Examples

Illustrative examples for triggering and monitoring agent flows via the REST API.

### Trigger a Flow (cURL)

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

Illustrative examples for speech-to-text and text-to-speech endpoints.

### Speech-to-Text (cURL)

```
# Transcribe audio file
curl -X POST https://<your-domain>/api/voice/<transcription-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "audio=@recording.wav" \
  -F "language=en"
```

### Text-to-Speech (cURL)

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

Illustrative examples for working with Model Context Protocol tools configured in your deployment.

### List Available MCP Tools (cURL)

```
# List configured MCP servers and tools
curl -X GET https://<your-domain>/api/mcp-tools/<list-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

MCP tools are invoked within agent flows — they are not called directly via the public REST API. Configure MCP servers through Connections → Connectors and reference them in flow node configurations.
