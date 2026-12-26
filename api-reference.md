# API Reference

Enterprise API documentation for Raghim AI Enterprise Agent Platform

Note: Operation names on this page are placeholders. Exact routes and schemas are shared during technical onboarding. For working calls, see the [API Quickstart](https://doc.raghim.com/api-quickstart.html).

## Authentication

All API endpoints require authentication except for login and registration.

POST /api/token

Authenticate user and receive JWT token

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

#### Response:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

POST /api/<register-operation>

Register new user account

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

GET /api/<current-user-operation>

Get current user information

#### Headers:

```
Authorization: Bearer <token>
```

POST /api/<mfa-verify-operation>

Verify a multi-factor authentication code and complete login

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Document Management

Upload, process, and manage documents in collections.

POST /api/documents/<upload-operation>

Upload documents for processing

#### Request:

```
Content-Type: multipart/form-data

{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

#### Response:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

GET /api/documents/<collection-operation>

List all document collections

#### Response:

```
[
  {
    "note": "Representative structure only",
    "details": "Field-level contracts are shared with approved integrators"
  }
]
```

## Chat & AI

Interact with AI models for question-answering and document analysis.

POST /api/chat/<message-operation>

Send message to AI chat interface

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

#### Response (Streaming):

```
{
  "note": "Server-sent event stream; detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Live Chat System

Real-time chat with agent handoff capabilities.

GET /api/live-chat/<conversation-operation>

Get active chat sessions

#### Response:

```
[
  {
    "note": "Representative structure only",
    "details": "Field-level contracts are shared with approved integrators"
  }
]
```

POST /api/live-chat/<handoff-accept-operation>

Accept handoff request

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Banking Integration

Specialized endpoints for financial document processing.

POST /api/banking/<workflow-operation>

Process banking documents with encryption

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

POST /api/banking/<upload-operation>

Upload banking and financial documents for processing

#### Request:

```
Content-Type: multipart/form-data

{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Admin Functions

Administrative endpoints for system management.

GET /api/admin/<user-operation>

List all users (admin only)

POST /api/admin/<user-operation>

Create new user (admin only)

GET /api/admin/<metrics-operation>

Get system metrics and statistics

## Analytics

Analytics and reporting endpoints.

GET /api/analytics/<usage-operation>

Get usage analytics

## Widgets

Widget management and embedding endpoints.

POST /api/widgets/<create-or-manage-operation>

Create new chat widget

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

POST /api/widgets/<embed-code-operation>

Get widget embed code

## Agent Flows

Create, trigger, and monitor agent flows — multi-step automated pipelines that combine RAG retrieval, tool execution, conditional logic, and human approval steps.

GET /api/agent/<flows-list-operation>

List available agent flows for the authenticated user

#### Response:

```
[
  {
    "note": "Representative structure only",
    "details": "Field-level contracts are shared with approved integrators"
  }
]
```

POST /api/agent/<flow-run-operation>

Trigger an agent flow run (streaming SSE response)

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

GET /api/agent/<flow-run-status-operation>

Check the status of a running or completed flow run

## MCP Tools

Manage Model Context Protocol (MCP) server configurations and available tool registrations.

GET /api/<mcp-server-list-operation>

List configured MCP servers and their available tools

POST /api/<mcp-server-configure-operation>

Register or update an MCP server configuration

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Voice

Speech-to-text transcription and text-to-speech synthesis endpoints.

POST /api/voice/<transcription-operation>

Transcribe audio to text (speech-to-text)

#### Request:

```
Content-Type: multipart/form-data

{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

POST /api/voice/<synthesis-operation>

Synthesise text to audio (text-to-speech)

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Organizations

Multi-tenant organization management, member invites, role assignment, and team sub-grouping.

GET /api/<organization-list-operation>

List organizations the current user belongs to

POST /api/<organization-invite-operation>

Invite a user to an organization with a specified role

#### Request Body:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Conversations

Retrieve and manage conversation history and transcripts.

GET /api/conversations/<list-operation>

List conversations for the authenticated user

DELETE /api/conversations/<delete-operation>/{conversation_id}

Delete a conversation and its message history

POST /api/<feedback-operation>

Capture a user rating or correction on an AI response

## External Connectors

OAuth-based connections to third-party cloud storage and SaaS data sources.

GET /api/<connector-list-operation>

List configured external connectors for an organization

POST /api/<connector-authorize-operation>

Begin an OAuth authorization flow for a supported connector

#### Response:

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Approval Workflows

Approval policies and pending-request queues for gating sensitive automated actions.

GET /api/<approval-list-operation>

List pending approval requests

POST /api/<approval-decision-operation>

Approve or reject a pending action

## Billing

Subscription tier, credit balance, and billing-portal access.

GET /api/billing/<status-operation>

Retrieve current subscription tier and credit balance

POST /api/<billing-portal-operation>

Generate a billing-portal access link

## Single Sign-On (SSO)

OpenID Connect (OIDC) based SSO login initiation and callback handling.

GET /api/<sso-login-operation>

Initiate OIDC login — redirects to the configured identity provider

GET /api/<sso-callback-operation>

OIDC callback — processes identity provider response and creates session

## Compliance & Consent

User consent record management and compliance audit data access.

POST /api/consent/<record-operation>

Record user consent for a given policy version

GET /api/<audit-export-operation>

Retrieve compliance audit logs and data access records (admin only)

## License

Check platform license status and active feature entitlements.

GET /api/license/<status-operation>

Return license status and enabled feature flags for this deployment

#### Response:

```
{
  "note": "Representative structure only",
  "details": "Field-level contracts are shared with approved integrators"
}
```

## Error Codes

|  Code |  Message |  Description |
| --- | --- | --- |
|  400 |  Bad Request |  Invalid request parameters |
|  401 |  Unauthorized |  Authentication required |
|  403 |  Forbidden |  Insufficient permissions |
|  404 |  Not Found |  Resource not found |
|  429 |  Too Many Requests |  Rate limit exceeded |
|  500 |  Internal Server Error |  Server error occurred |
