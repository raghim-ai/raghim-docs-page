# Security Guide

Comprehensive security guide for Raghim AI Enterprise Agent Platform

Security Flow: Identity controls -> Data protections -> Network controls -> Audit/retention -> Audit review.

## Authentication

Secure authentication mechanisms to protect access to your Raghim AI Enterprise system.

### JWT Token Authentication

- Secure token-based authentication
- Sessions last 60 minutes by default; each organisation can set its own timeout
- Signing out revokes the token

### Multi-Factor Authentication

- TOTP-based MFA support
- Backup recovery codes
- Organisations can require MFA

### Single Sign-On (SSO)

- OpenID Connect (OIDC) / OAuth 2.0
- OIDC-compatible identity providers (Okta, Azure AD, Google Workspace, etc.)

SAML-based identity providers are on the product roadmap. Current SSO support requires an OIDC-compatible identity provider.

### Session Management

- Secure session handling
- Automatic session timeout
- Session invalidation

## Authorization

Role-based access control and permission management.

### Organisation Roles

- Owner: organisation, members and billing; chooses the Auditors
- Admin: members, widgets, collections and support dashboard
- Member: works with document collections
- Widget creator: manages chat widgets
- Viewer: no management permissions
- Auditor: a separate permission, granted only by the owner, to read and export the organisation’s audit log and archived staff chats. A role alone, including admin, does not give this access.

## Data Encryption

How credentials and traffic are protected, and what you should protect yourself.

### Data at Rest

- Encrypted storage of sensitive credentials and secrets
- Server secrets are kept in plain text in .env and secrets/: restrict access to them
- Documents and the database are not encrypted by the application: use disk encryption

### Data in Transit

- TLS through the built-in reverse proxy (TLS_MODE: internal, custom or auto)
- TLS_MODE=off serves plain HTTP: use it only behind your own TLS terminator
- Secure API communication

### Credential & Secret Encryption

- OAuth tokens and connector credentials encrypted at rest
- Configurable, environment-scoped encryption keys
- Explicit failure over silent plaintext fallback
- Per-organization secret isolation

### Key Management

- Secure key storage
- Keys configured per-environment, never checked into code
- Fallback keys supported for migration continuity

## Network Security

Network-level security controls and protection mechanisms.

### Firewall Configuration

```
# Recommended firewall rules
- Allow HTTPS (443) from trusted networks
- Allow SSH (22) from admin IPs only
- Block all other incoming traffic
- Put DDoS protection in front of internet-facing installs
```

### IP Access Controls

- Rate Limiting: limits sign-in attempts and widget requests to curb abuse
- Widget Domain Restrictions: Restrict embeddable widgets to approved domains

### CORS Configuration

```
# Secure CORS settings
Access-Control-Allow-Origin: https://yourdomain.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Max-Age: 86400
```

## Audit Logging

A signed audit trail you can verify.

### Integrity

- Entries are signed with AUDIT_HMAC_KEY and chained
- The chain is verified every day
- Optional second copy outside the server, asked at install
- Events can be sent to your SIEM by webhook (Admin > System settings)

### What Is Recorded

- Sign-ins, permission and configuration changes, data access and tool calls
- Chat entries hold references (documents, model, fingerprints), not the message text
- Sensitive values are masked in logs and decision records

### Access and Retention

- The organisation’s log export and archived staff chats require the Auditor permission
- Staff chats are archived for 7 years by default (adjustable)
- Compliance and data-access log entries are kept 7 years, security events 1 year, system events 90 days

## Security Architecture

Multi-layered security approach ensuring comprehensive protection.

#### External Access Layer

• HTTPS/TLS Encryption

• Rate Limiting

• Firewall (your infrastructure)

• CORS Configuration

• Widget Domain Restrictions

• File Upload Malware Scanning

#### Authentication & Authorization

• JWT Token Authentication

• Multi-Factor Authentication (MFA)

• SSO via OpenID Connect (OIDC)

• Role-Based Access Control (RBAC)

• Device Recognition & Trust

• Session Management

#### Application Security Layer

• Input Validation & Sanitization

• Advanced Threat Detection

• AI Struggle Detection

• Suspicious Activity Monitoring

• Encrypted Credential Storage

• Prompt Injection Protection

• PII Detection & Masking

• Banking Document Processing

#### Data Protection Layer

• Encrypted Secret Storage

• Database Security Policies

• Multi-Tenant Data Isolation

• Automated Backup & Recovery

• Signed Audit Logging

• Data Retention Policies

• Controls Supporting Compliance Work

• Security Event Monitoring

#### Compliance Support

Controls that support your compliance programme. No certification is claimed.

### Security Layer Overview

- External Access Layer: Network security, DDoS protection, and access controls
- Authentication & Authorization: Multi-factor authentication, RBAC, and device trust
- Application Security: Threat detection, credential encryption, and PII protection
- Data Protection: Secret encryption, signed audit logging and retention
- Compliance Support: Controls that support your own compliance work

## Advanced Security Features

Enterprise-grade security capabilities for regulated industries.

### External Database Connector Security

- Row-level security enforcement on connected customer databases
- Scoped, read-limited query access
- Per-tenant query isolation
- Application-level multi-tenant data isolation

### Advanced Threat Detection

- AI struggle detection algorithms
- Suspicious activity monitoring
- Automated escalation triggers
- Real-time security event analysis
- Prompt injection detection and input sanitisation
- File upload malware scanning (ClamAV-compatible)

### Banking & Financial Document Processing

- PII scan before indexing, with a per-collection policy: allow (default), warn or block
- Document-template based processing workflows
- Regulated-workflow integration support

### Database Security

- Multi-level permission systems
- Security event logging
- Team-based access control
- Suspicious activity detection

## Compliance & Standards

Controls that support your compliance work. We claim no certification or third-party audit; you are responsible for validating your deployment.

### PII Detection & Handling

```
# Documents: scanned before indexing
- Card numbers, IBAN, bank codes
- National ID and passport numbers
- Policy per collection: allow (default), warn or block
- Documents are not anonymised

# Requests to the model (LLM_PII_MASK_ENABLED, on by default)
- Card, IBAN and national ID numbers, email addresses, phone numbers
- Names and addresses are not masked
```

### Data Retention & Governance

```
# Retention
- Archived staff chats: 7 years by default, set per organisation
- Audit log: up to 7 years, by event type
- Consent-based retention: short-lived by default (hours, not years)
- Temporary processing files: auto-purged
```

## Keeping Your Deployment Secure

A self-hosted install is run and monitored by you. Raghim has no access to it.

- Upgrade to new releases
- Back up the database and keep a copy off the server
- Encrypt the disk and restrict access to .env
- Monitor logs and audit alerts
- Run your own security testing before production
