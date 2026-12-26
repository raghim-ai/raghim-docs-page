# Configuration Guide

Enterprise configuration guide for Raghim AI Enterprise Agent Platform

Configuration Flow: Set required env vars -> tune provider/model settings -> enforce security controls -> validate with health checks.

## Environment Variables

Configure your system using environment variables.

License Note: The platform license is embedded in the compiled image. No license key environment variable is required.

|  Variable |  Description |  Default |
| --- | --- | --- |
|  `JWT_SECRET_KEY` |  JWT secret for authentication |  Generated |
|  `POSTGRES_PASSWORD` |  PostgreSQL database password |  Generated |
|  `REDIS_PASSWORD` |  Redis cache password |  Generated |
|  `GPU_ENABLED` |  Enable GPU acceleration |  Set by GPU detection |
|  `LLM_PROVIDER` |  Always `vllm`: Raghim runs open models on your own vLLM server. Cloud model providers are not part of the self-hosted release. |  `vllm` |
|  `VLLM_BASE_URL` |  URL of your vLLM server: the bundled `vllm` container, or a server elsewhere on your network (needs `EGRESS_NETWORK=true`) |  `http://vllm:8000` |
|  `VLLM_MODEL` |  Model name served by your vLLM instance |  Written to .env by the installer |
|  `EGRESS_NETWORK` |  Give the backend and worker a route out of the internal network, for connectors, public web access or services on your own network. Asked by the installer. |  `false` |
|  `TLS_MODE` |  HTTPS certificate: `internal` (made on your server), `custom` (your own), `auto` (Let’s Encrypt) or `off` |  `internal` |
|  `EMBEDDING_MODEL` |  Multilingual embedding model (bundled in image) |  Bundled |
|  `ALLOWED_ORIGINS` |  Comma-separated CORS allowed origins. If blank, uses FRONTEND_URL and API_URL defaults. |  Empty |
|  `WIDGET_DOMAINS` |  Additional domains allowed to embed chat widgets |  Empty |
|  `SSO_ENABLED` |  Enable Single Sign-On via OpenID Connect (OIDC) |  `false` |
|  `ENABLE_API_DOCS` |  Expose OpenAPI docs at /docs and /redoc. Keep off in production. |  `false` |
|  `RUN_MIGRATIONS_ON_STARTUP` |  Run database migrations on API startup. Set false on secondary replicas. |  `true` |
|  `AUTH_COOKIE_SECURE` |  Set Secure flag on auth cookie. Must be true in production (HTTPS). |  `true` |
|  `FRONTEND_URL` |  Frontend access URL |  https://<app-domain> |
|  `API_URL` |  Backend API URL |  https://<api-domain> |
|  `VLLM_TRAINING_MODEL` |  Base model used for training; its weights must be in the `vllm_models` volume |  Set in the compose file |
|  `SSO_ALLOWED_EMAIL_DOMAINS` |  Email domains allowed to sign in with SSO. Empty allows every account at your identity provider; set it. |  Empty |
|  `LOGIN_DEVICE_STEP_UP` |  Ask for a recovery code on a password sign-in from an unknown device or IP address |  `false` |
|  `LLM_PII_MASK_ENABLED` |  Mask card, IBAN, national ID, email and phone values in requests sent to the model (names are not covered) |  `true` |
|  `AUDIT_HMAC_KEY` |  Key that signs audit entries. Required; keep it safe. |  Generated |
|  `AUDIT_CHAIN_COPY_HOST_DIR` |  Folder on the host, ideally mounted from another machine, for a second copy of the audit chain. Asked by the installer. |  Empty |
|  `AUDIT_CHAIN_HEAD_DIR` |  Set to `/app/audit_chain_copy` to write the second copy into that folder |  Empty |
|  `AUDIT_CHAIN_HEAD_URL` |  Or a web address on your network that receives the second copy |  Empty |
|  `WEBHOOK_ALLOWED_HOSTS` |  Internal hosts that webhooks may call, such as your SIEM (comma-separated) |  Empty |

## Database Configuration

Configure database settings for optimal performance.

### PostgreSQL Settings

```
# Database configuration
POSTGRES_DB=raghim_ai
POSTGRES_USER=raghim_user
POSTGRES_PASSWORD=your-secure-password
POSTGRES_HOST=postgres
POSTGRES_PORT=5432

# Or use a full connection URL (takes precedence)
DATABASE_URL=postgresql://raghim_user:your-secure-password@postgres:5432/raghim_ai

# Connection pooling (per API replica)
DB_POOL_SIZE=10
DB_MAX_OVERFLOW=20
DB_POOL_TIMEOUT=10
DB_STATEMENT_TIMEOUT_MS=30000
```

### Redis Cache Settings

```
# Redis configuration
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=secure_password
```

## AI Model Settings

Configure AI models and processing parameters.

### Model Configuration

```
# vLLM — self-hosted inference (data stays on your infrastructure)
VLLM_BASE_URL=http://vllm:8000
VLLM_MODEL=<model-name>   # weights must already be in the vllm_models volume

# The embedding model is bundled in the image; no setting is needed
```

### Model Server Settings

```
# Context length and GPU memory share of the model server
VLLM_MAX_MODEL_LEN=12288
VLLM_GPU_MEMORY_UTILIZATION=0.90
VLLM_TENSOR_PARALLEL_SIZE=1   # number of GPUs the model is split across
```

## Security Configuration

Configure security settings and access controls.

### Authentication Settings

```
# JWT configuration (only the secret key is operator-configurable)
JWT_SECRET_KEY=your-secret-key-minimum-32-chars

# SSO via OpenID Connect
SSO_ENABLED=false
SSO_OIDC_DISCOVERY_URL=https://idp.example.com/.well-known/openid-configuration
SSO_CLIENT_ID=your-client-id
SSO_CLIENT_SECRET=your-client-secret
SSO_PROVIDER_NAME=SSO
# Empty allows every account at your identity provider
SSO_ALLOWED_EMAIL_DOMAINS=yourcompany.com
```

### CORS & Cookie Configuration

Restrict access by IP address at your firewall or reverse proxy. Widget rate limits and abuse thresholds are configurable with environment variables.

```
# CORS — restrict to your actual domains
ALLOWED_ORIGINS=https://your-app-domain.com,https://your-api-domain.com

# Widget embedding — only list domains that host your embedded chat widgets
WIDGET_DOMAINS=https://your-customer-site.com

# Widget rate limiting (abuse protection)
WIDGET_RATE_LIMIT_IP_PER_MINUTE=<policy-default>

# Auth cookie — must be true when serving over HTTPS
AUTH_COOKIE_SECURE=true
```

## Performance Tuning

Optimize system performance for your environment.

### Resource Allocation (Docker Compose)

These set Docker Compose resource constraints for each service container.

```
# Docker Compose resource limits for the backend container
BACKEND_CPU_LIMIT=8.0
BACKEND_MEMORY_LIMIT=8G
BACKEND_CPU_RESERVATION=2.0
BACKEND_MEMORY_RESERVATION=4G

# Celery worker concurrency (document processing)
CELERY_CONCURRENCY=4
```

### Optimization Settings

```
# API documentation (disable in production)
ENABLE_API_DOCS=false

# Database migration on startup (disable on secondary API replicas)
RUN_MIGRATIONS_ON_STARTUP=true

# Scheduled background jobs (disable on secondary API replicas)
ENABLE_APSCHEDULER=true

# Logging
LOG_LEVEL=INFO
```
