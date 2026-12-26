# Integration Guide

Enterprise integration guide for Raghim AI Enterprise Agent Platform

Integration Flow: Auth first -> API test -> Embed/automation integration -> Event validation -> Production hardening.

## API Integration

Integrate Raghim AI Enterprise Agent Platform with your existing applications using our comprehensive REST API.

### Base URL

```
https://<your-domain>/api
```

### Authentication

All API requests require authentication using JWT tokens.

```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Common Endpoints

#### Document Management

Upload and manage documents

#### AI Processing

Send queries and get AI responses

#### User Management

Manage users and permissions

#### Analytics

Access usage and performance data

#### External Connectors

OAuth-based connections to third-party cloud storage and SaaS sources

#### Billing

Subscription tier, credit balance, and billing-portal access

## Widget Embedding

Embed Raghim AI chat widgets directly into your existing applications.

### Basic Widget Embedding

Each widget is generated from the Widgets page, which produces a self-contained embed snippet keyed to that widget's configuration. Paste the generated snippet into your page — no separate script initialization required.

```
<!-- Illustrative only: generated snippet from Widgets -> Embed Code -->
<!-- note: "Actual markup and options are versioned per deployment profile" -->
```

### Custom Styling

Widget theme, position, and color options are configured on the Widgets page and are baked into the generated embed snippet — no client-side JavaScript configuration is needed.

## Authentication

Secure authentication methods for API access.

### JWT Token Authentication

```
# Log in (form encoded, not JSON)
curl -X POST https://<your-domain>/api/token \
  -d "username=you@example.com" -d "password=YOUR_PASSWORD"

# Use the returned access_token in subsequent requests
curl https://<your-domain>/api/<collection-operation> \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Integration Verification

Validate your integration in this order:

- Authenticate and verify token/cookie behavior.
- Call one read endpoint and one write endpoint.
- Validate error handling and retry strategy.
- Confirm audit/trace visibility for key actions.
- Confirm agent flow triggers and MCP tool calls succeed in staging before enabling in production.

## Workflow Automation & MCP Integration

Connect external tools and systems to agent flows with connectors and the Model Context Protocol (MCP).

### Connectors

Connectors are set up on the Connectors page. They include OAuth-based connections to third-party cloud storage and SaaS data sources, whose actions can be used in agent flows.

### MCP Tool Integration

The platform supports the Model Context Protocol (MCP) for connecting external tools, databases, and APIs to agent flows at runtime.

#### MCP Server Configuration

Add MCP servers via the Connectors page. Each server exposes a set of callable tools available within flow nodes.

#### SQL Database Connector

Connect SQL databases (PostgreSQL, MySQL, Oracle) to enable natural-language-to-SQL query flows within the agent engine.

#### Tool Allowlisting

Each MCP server's tools can be individually allowlisted to enforce least-privilege access within flows.

### Agent Flow Triggers

Agent flows can be triggered by a webhook call, on a schedule, or by incoming events. Flows support conditional branching, human approval steps, and multi-step tool execution.

```
# Trigger an agent flow by webhook (illustrative)
# The flow's trigger token in the URL authorizes the call: keep it secret
POST /api/agent/<flow-trigger-operation>/<trigger-token>
Content-Type: application/json

{
  "note": "Trigger payload schema available in approved technical onboarding"
}
```

## Code Examples

Practical examples for common integration scenarios.

Note: No official SDK is published. Use your preferred HTTP client. See the [API Quickstart](https://doc.raghim.com/api-quickstart.html) for the same calls with `curl`.

### Python Integration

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
