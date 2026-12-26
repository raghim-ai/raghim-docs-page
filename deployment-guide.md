# Deployment Guide

Enterprise guide for deploying Raghim AI Enterprise Agent Platform

Deployment Flow: Choose deployment mode -> Configure env -> Deploy -> Verify health -> Run rollback/fix playbook.

## Prerequisites

### System Requirements

- OS: 64-bit Linux with Docker (a recent Ubuntu or Debian is recommended)
- RAM: 16GB minimum, 32GB+ recommended
- Storage: 100GB+ free disk space (application images about 30 GB; the vLLM image and model weights, 8–50 GB depending on the model, come on top)
- CPU: 4 cores minimum, 8 cores recommended
- GPU / VRAM: NVIDIA GPU with CUDA support for the language model, on this host or on another server of your network. 24 GB+ VRAM recommended; 8 GB minimum for small quantised models. Raghim runs open models on your own vLLM server; it does not use cloud model providers.

### Software Requirements

- Docker: 20.10+
- Docker Compose: 2.0+
- Tools: bash, openssl, curl and python3 (used by the install and upgrade scripts)
- Registry access: the host must reach Docker Hub to pull images at install and upgrade

## System Architecture

Understanding the Raghim AI Enterprise system architecture for optimal deployment.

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

• Single Sign-On (SSO)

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

### Architecture Overview

- Frontend Layer: React application with Nginx proxy
- Backend Layer: FastAPI-based Python application
- Database Layer: PostgreSQL + Redis + pgvector
- AI Layer: open models served by vLLM on your own GPU
- Security Layer: Multi-layered security with encryption and access controls

## Package Deployment

A self-contained deployment package — a Docker Compose configuration plus a small set of install/operations scripts.

1

### Download Package

After activating your license, download the latest package from downloads.raghim.com:

[Download raghim-enterprise-2.0.1.zip](https://downloads.raghim.com/enterprise/raghim-enterprise-2.0.1.zip)

```
# Extract the package
unzip raghim-enterprise-2.0.1.zip
cd raghim-enterprise-2.0.1
```

2

### Load the Model Weights (GPU hosts)

The installer never downloads models, and the model server does not start without them. Create `.env` first, check `VLLM_MODEL` in it, then copy that model in Hugging Face cache format into the `vllm_models` volume. Do the same for `VLLM_TRAINING_MODEL` if you will train models. The embedding model is already built into the application image.

```
./install.sh --write-env-only          # writes .env, starts nothing
grep -E '^VLLM_(TRAINING_)?MODEL=' .env

# On a machine with internet access (Hugging Face CLI)
HF_HOME=./hf hf download <value-of-VLLM_MODEL>

# On the server, after copying the ./hf folder there
docker volume create docker-compose_vllm_models
docker run --rm -v docker-compose_vllm_models:/cache -v "$PWD/hf:/src:ro" alpine cp -a /src/hub /cache/
```

If your model does not return separate reasoning text, set `VLLM_REASONING_PARSER=` (empty) in `.env`, otherwise replies come back empty.

3

### Run the Installer

Run `install.sh`, which auto-detects your network configuration, generates a secure `.env` with generated secrets, pulls the required container images, and starts the stack.

```
./install.sh
```

Note: On first run you'll be prompted to review the generated environment configuration before the stack starts.

4

### Automated / CI Deployment

For CI/CD or unattended environments, set your configuration via environment variables before running — the same script skips interactive prompts when it detects a non-interactive shell.

```
# Automated deployment (non-interactive)
./install.sh
```

Warning: Non-interactive deployment still generates strong random secrets, but review the resulting .env before exposing the deployment to production traffic.

## Upgrade

Back up the database, then run the upgrade script from the release folder with the version you want. It pulls the new images, restarts the stack and waits for the backend; database migrations run on startup.

```
./scripts/backup_now.sh
./upgrade.sh <version>
```

## Licensing & Activation

A new deployment starts in a time-limited evaluation trial; a previously-activated license that lapses gets a separate renewal grace period. The application requires an activated license once its trial or grace window ends.

### How It Works

- A brand-new, never-activated deployment runs on a short evaluation trial with no configuration required — once it ends without an activated license, the application requires activation before it will continue serving requests.
- A deployment that was previously activated and whose license has since lapsed gets a separate, short renewal grace period instead of a new trial.
- Activation works in fully offline / air-gapped environments: the deployment generates a system-specific activation request, which you exchange for a signed license file — no persistent internet connection is required for ongoing operation.

### Getting a License

Activate or purchase a license at [raghim.com](https://www.raghim.com/login), or contact [sales@raghim.com](mailto:sales@raghim.com). The admin dashboard shows your current license status and remaining trial/grace time at any point.

## Network & Connectors

The self-hosted release needs no internet connection at runtime. Installing and upgrading need access to Docker Hub to pull images, and on apt-based GPU hosts the installer may install the NVIDIA Container Toolkit. The application runs on an internal Docker network with no route out, and outside addresses are refused in the code as well.

- During install, the installer asks whether the application should reach other systems (connectors, public web pages, or services on your own network such as a database, mail server, SSO or a separate GPU server). Your answer is saved as EGRESS_NETWORK in .env.
- Connectors (Google, Microsoft, Slack, WhatsApp) are off by default. An organisation admin turns each one on in Security settings and chooses whether all members or only admins see it. They use your organisation’s own app keys, never Raghim’s.
- Public web access (importing public web pages and sitemaps, and sending webhooks to public addresses) is a separate admin switch, off by default. Every change to these switches is recorded in the audit log.
- HTTPS uses a certificate made on your server by default (TLS_MODE=internal). Set TLS_MODE=custom to use your own certificate, or TLS_MODE=auto for Let’s Encrypt when the server is reachable from the internet.

## Cloud Deployment

Deploy on cloud platforms with external GPU support for enhanced performance.

### Self-Hosted GPU Deployment

1

#### Provision a GPU-Enabled Host

- Any machine with an NVIDIA GPU — local hardware or a rented cloud GPU instance — running the standard deployment package
- Choose a recent Linux image with the NVIDIA Docker runtime installed
- Configure SSH key-based access

2

#### Start the Self-Hosted Inference Service

`./install.sh` detects an NVIDIA GPU and starts the model server for you, once the model weights are loaded. To start it by hand:

```
# Start the stack with the GPU profile
docker compose -f docker-compose/docker-compose.yml -f docker-compose/docker-compose.gpu.yml --env-file .env --profile gpu up -d
# When EGRESS_NETWORK=true, also add:
#   -f docker-compose/docker-compose.connectors.yml
```

## Configuration

Configure your deployment using environment variables and configuration files.

### Environment Variables

|  Variable |  Description |  Default |
| --- | --- | --- |
|  `JWT_SECRET_KEY` |  JWT secret for authentication |  Generated |
|  `POSTGRES_PASSWORD` |  Database password |  Generated |
|  `REDIS_PASSWORD` |  Redis cache password |  Generated |
|  `GPU_ENABLED` |  Enable GPU acceleration |  set by GPU detection |
|  `FRONTEND_URL` |  Frontend access URL |  `https://<app-domain>` |
|  `API_URL` |  Backend API URL |  `https://<api-domain>` |
|  `WIDGET_DOMAINS` |  Widget embedding domains |  Empty |

### Model Configuration

```
# Models (override in .env)
# The embedding model is bundled in the image and loaded offline
VLLM_MODEL=<model-name>   # the installer writes a default; weights must be loaded first
# The bundled vllm container, or a vLLM server elsewhere on your network (needs EGRESS_NETWORK=true)
VLLM_BASE_URL=http://vllm:8000

# Model server tuning
VLLM_MAX_MODEL_LEN=12288
VLLM_GPU_MEMORY_UTILIZATION=0.90
```

## Manual Compose Commands

Use `./install.sh` to install. For day-to-day work, run these from the release folder. On GPU hosts add `-f docker-compose/docker-compose.gpu.yml --profile gpu`; when `EGRESS_NETWORK=true` add `-f docker-compose/docker-compose.connectors.yml` to any `up` command.

```
# Start or update the stack
docker compose -f docker-compose/docker-compose.yml --env-file .env up -d

# Check services
docker compose -f docker-compose/docker-compose.yml --env-file .env ps
curl -sk https://<app-domain>/api/health

# Follow backend logs
docker compose -f docker-compose/docker-compose.yml --env-file .env logs -f backend
```

## Optional & Bundled Services

### Monitoring Stack

The deployment package includes an optional monitoring stack (Prometheus, Grafana, and metric exporters) that can be enabled via a Docker Compose profile. These services are disabled by default to conserve resources on smaller deployments.

```
# Enable monitoring stack (Prometheus + Grafana + exporters)
docker compose -f docker-compose/docker-compose.yml --env-file .env --profile monitoring up -d

# Check monitoring services
docker ps | grep -E "raghim-prometheus|raghim-grafana"
```

Resource note: The monitoring stack adds approximately 2–4 GB RAM overhead. Ensure your host has sufficient capacity before enabling.

### Connectors

Connectors run inside the backend; there are no separate connector containers. Settings are managed in the app. If a connector fails, check the backend and worker logs.

```
docker compose -f docker-compose/docker-compose.yml --env-file .env logs --tail=50 backend worker
```

## Deployment Verification

Verify your deployment is working correctly using the provided health checks.

### Health Check

```
# Run comprehensive health check
./scripts/health_check.sh
```

This will check all services and provide status information.

### Service Status

```
# Check running containers
docker compose -f docker-compose/docker-compose.yml --env-file .env ps

# View service logs
docker compose -f docker-compose/docker-compose.yml --env-file .env logs -f
```

### Access URLs

Frontend: `https://<app-domain>`

Backend API: `https://<api-domain>`

Health Check: `https://<api-domain>/api/health`

Worker Status: `docker logs raghim-worker`

## Common Issues

### Connection Refused

Symptoms: "This site can't be reached" or "ERR_CONNECTION_REFUSED"

#### Solutions:

- Check if containers are running:
- Verify firewall settings (ports 80, 443)
- Use external IP for VM deployments
- Test from server:

### GPU Not Detected

Symptoms: Slow AI responses, GPU not utilized

#### Solutions:

- Install NVIDIA Docker runtime
- Check `VLLM_BASE_URL` in .env and that the vLLM container is running
- Check CUDA installation
- Verify GPU availability: nvidia-smi

### Memory Issues

Symptoms: Out of memory errors, slow performance

#### Solutions:

- Increase system RAM
- Lower `CELERY_CONCURRENCY`: each document worker process loads its own copy of the embedding model (about 2.5 GB)
- Lower `VLLM_GPU_MEMORY_UTILIZATION` or `VLLM_MAX_MODEL_LEN`, or use a smaller `VLLM_MODEL`
- Use smaller models

### Database Connection

Symptoms: Database connection errors or vector search failures

#### Solutions:

- Check PostgreSQL container status: `docker logs raghim-postgres`
- Verify database credentials in .env
- Check network connectivity between containers
- Review database logs: `docker ps | grep raghim-postgres`
- Note: pgvector is integrated into PostgreSQL — no separate vector database container or port is used
