# Guide de Configuration

Guide de configuration entreprise de la plateforme d’agents IA Raghim AI

Processus de configuration : définir les variables d’environnement requises -> ajuster les paramètres du fournisseur et du modèle -> appliquer les contrôles de sécurité -> valider avec les contrôles d’intégrité.

## Variables d’environnement

Configurez votre système à l’aide de variables d’environnement.

Remarque sur la licence : la licence de la plateforme est intégrée à l’image compilée. Aucune variable d’environnement de clé de licence n’est requise.

|  Variable |  Description |  Valeur par défaut |
| --- | --- | --- |
|  `JWT_SECRET_KEY` |  Secret JWT pour l'authentification |  Généré |
|  `POSTGRES_PASSWORD` |  Mot de passe de la base de données PostgreSQL |  Généré |
|  `REDIS_PASSWORD` |  Mot de passe du cache Redis |  Généré |
|  `GPU_ENABLED` |  Activer l'accélération GPU |  Selon la détection du GPU |
|  `LLM_PROVIDER` |  Toujours `vllm` : Raghim exécute des modèles ouverts sur votre propre serveur vLLM. Les fournisseurs de modèles cloud ne font pas partie de la version auto-hébergée. |  `vllm` |
|  `VLLM_BASE_URL` |  URL de votre serveur vLLM : le conteneur `vllm` fourni, ou un serveur situé ailleurs sur votre réseau (nécessite `EGRESS_NETWORK=true`) |  `http://vllm:8000` |
|  `VLLM_MODEL` |  Nom du modèle servi par votre instance vLLM |  Écrit dans .env par l’installateur |
|  `EGRESS_NETWORK` |  Donne au backend et au worker une route vers l’extérieur du réseau interne, pour les connecteurs, l’accès au web public ou les services de votre propre réseau. Demandé par le programme d’installation. |  `false` |
|  `TLS_MODE` |  Certificat HTTPS : `internal` (créé sur votre serveur), `custom` (le vôtre), `auto` (Let’s Encrypt) ou `off` |  `internal` |
|  `EMBEDDING_MODEL` |  Modèle d’embedding multilingue (inclus dans l’image) |  Intégré |
|  `ALLOWED_ORIGINS` |  Origines CORS autorisées, séparées par des virgules. Si le champ est vide, les valeurs par défaut FRONTEND_URL et API_URL sont utilisées. |  Vide |
|  `WIDGET_DOMAINS` |  Domaines supplémentaires autorisés à intégrer des widgets de chat |  Vide |
|  `SSO_ENABLED` |  Activer l’authentification unique (SSO) via OpenID Connect (OIDC) |  `false` |
|  `ENABLE_API_DOCS` |  Expose la documentation OpenAPI sur /docs et /redoc. À laisser désactivé en production. |  `false` |
|  `RUN_MIGRATIONS_ON_STARTUP` |  Exécuter les migrations de base de données au démarrage de l’API. Définissez la valeur sur false sur les réplicas secondaires. |  `true` |
|  `AUTH_COOKIE_SECURE` |  Définir l’attribut Secure sur le cookie d’authentification. Doit être true en production (HTTPS). |  `true` |
|  `FRONTEND_URL` |  URL d'accès Frontend |  https://<app-domain> |
|  `API_URL` |  URL de l'API Backend |  https://<api-domain> |
|  `VLLM_TRAINING_MODEL` |  Modèle de base pour l’entraînement ; ses poids doivent être dans le volume `vllm_models` |  Défini dans le fichier compose |
|  `SSO_ALLOWED_EMAIL_DOMAINS` |  Domaines e-mail autorisés à se connecter via SSO. Vide : autorise tous les comptes de votre fournisseur d’identité; définissez-le. |  Vide |
|  `LOGIN_DEVICE_STEP_UP` |  Demander un code de récupération lors d’une connexion par mot de passe depuis un appareil ou une adresse IP inconnus |  `false` |
|  `LLM_PII_MASK_ENABLED` |  Masquer les numéros de carte, IBAN, identifiants nationaux, e-mails et téléphones dans les requêtes envoyées au modèle (les noms ne sont pas couverts) |  `true` |
|  `AUDIT_HMAC_KEY` |  Clé qui signe les entrées d’audit. Obligatoire ; conservez-la en lieu sûr. |  Généré |
|  `AUDIT_CHAIN_COPY_HOST_DIR` |  Dossier du serveur, idéalement monté depuis une autre machine, pour une seconde copie de la chaîne d’audit. Demandé par l’installateur. |  Vide |
|  `AUDIT_CHAIN_HEAD_DIR` |  Mettre `/app/audit_chain_copy` pour écrire la seconde copie dans ce dossier |  Vide |
|  `AUDIT_CHAIN_HEAD_URL` |  Ou une adresse web de votre réseau qui reçoit la seconde copie |  Vide |
|  `WEBHOOK_ALLOWED_HOSTS` |  Hôtes internes que les webhooks peuvent appeler, par exemple votre SIEM (séparés par des virgules) |  Vide |

## Configuration Base de Données

Configurez les paramètres de base de données pour des performances optimales.

### Paramètres PostgreSQL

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

### Paramètres Cache Redis

```
# Redis configuration
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=secure_password
```

## Paramètres Modèles IA

Configurez les modèles IA et les paramètres de traitement.

### Configuration Modèle

```
# vLLM — self-hosted inference (data stays on your infrastructure)
VLLM_BASE_URL=http://vllm:8000
VLLM_MODEL=<model-name>   # weights must already be in the vllm_models volume

# The embedding model is bundled in the image; no setting is needed
```

### Paramètres du serveur de modèles

```
# Context length and GPU memory share of the model server
VLLM_MAX_MODEL_LEN=12288
VLLM_GPU_MEMORY_UTILIZATION=0.90
VLLM_TENSOR_PARALLEL_SIZE=1   # number of GPUs the model is split across
```

## Configuration Sécurité

Configurez les paramètres de sécurité et les contrôles d'accès.

### Paramètres Authentification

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

### Configuration CORS et cookies

Restreignez l’accès par adresse IP sur votre pare-feu ou proxy inverse. Les limites de débit et seuils d’abus des widgets se règlent par variables d’environnement.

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

## Optimisation Performance

Optimisez les performances système pour votre environnement.

### Allocation des ressources (Docker Compose)

Ces paramètres définissent les limites de ressources Docker Compose pour le conteneur de chaque service.

```
# Docker Compose resource limits for the backend container
BACKEND_CPU_LIMIT=8.0
BACKEND_MEMORY_LIMIT=8G
BACKEND_CPU_RESERVATION=2.0
BACKEND_MEMORY_RESERVATION=4G

# Celery worker concurrency (document processing)
CELERY_CONCURRENCY=4
```

### Paramètres Optimisation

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
