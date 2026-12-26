# Self-host Quick Start

Install Raghim on your own infrastructure in minutes. Looking to use the hosted app or connect an AI assistant instead? See the [API Quickstart](https://doc.raghim.com/api-quickstart.html) or [MCP Setup](https://doc.raghim.com/mcp-setup.html).

Execution Flow: What this page does -> Prerequisites -> Steps -> Verify -> Common fixes. Use the commands exactly as shown for a copy-tested path.

## Prerequisites

Ensure your system meets the minimum requirements before installation.

### System Requirements

- OS: Linux (Ubuntu 20.04+, CentOS 7+)
- RAM: 16GB minimum, 32GB+ recommended
- Storage: 100GB+ free disk space
- CPU: 4 cores minimum, 8 cores recommended
- GPU / VRAM: NVIDIA GPU with CUDA support for the language model, on this host or on another server of your network. 24 GB+ VRAM recommended; 8 GB minimum for small quantised models.
- NVIDIA Container Toolkit: Required when GPU is local (enables Docker GPU passthrough)

### Software Requirements

- Docker: 20.10+
- Docker Compose: 2.0+
- Python: python3 (used by the upgrade script)
- Git: Latest version

## Installation

Deploy Raghim AI Enterprise using the release package. The server needs internet access during installation to pull the container images; the application then runs without it.

1

### Download Package

After activating your license, download the latest package from downloads.raghim.com:

[Download raghim-enterprise-2.0.1.zip](https://downloads.raghim.com/enterprise/raghim-enterprise-2.0.1.zip)

```
# Extract the package
unzip raghim-enterprise-<version>.zip
cd raghim-enterprise-<version>
```

2

### Run the Installer

Run `install.sh`, which detects your network configuration, generates a `.env` with secrets, and starts the stack.

```
./install.sh
```

Note: `install.sh` auto-detects your network configuration and generates a secure `.env` file automatically — no manual editing required for a default deployment.

Load the model weights: Raghim never downloads the language model. Put the weights of the model named in `VLLM_MODEL` (in `.env`) into the `vllm_models` Docker volume before the model server starts. The installer tells you the full volume name if the weights are missing.

```
# On a machine with internet access
HF_HOME="$PWD/hf" hf download <your VLLM_MODEL>

# Copy the hf folder to the server, then
docker run --rm -v <vllm_models volume>:/cache -v "$PWD/hf:/src:ro" alpine cp -a /src/. /cache/
./install.sh
```

3

### Verify Installation

Check that all services are running correctly.

```
# Run health check
./scripts/health_check.sh
```

## Configuration

Configure your Raghim AI Enterprise system for your environment.

### Environment Variables

```
# Essential configuration
JWT_SECRET_KEY=your-secret-key
POSTGRES_PASSWORD=your-secure-password
REDIS_PASSWORD=your-secure-password

# Optional configuration
VLLM_MODEL=<self-hosted-model-default>
FRONTEND_URL=https://<app-domain>
API_URL=https://<api-domain>
```

### Default Administrator Account

A default administrator account is created automatically during first boot. A random password is generated at deployment time and written to your environment configuration and a local secrets file — it is never a fixed default.

```
Username: admin
Password: <generated at deployment time — see your .env / secrets output>
```

Security: Retrieve the generated password from your deployment output immediately after deployment, log in, and set your own password. The system enforces a mandatory password change on first login and will not grant access until it is completed.

## First Steps

Start using your Raghim AI Enterprise system.

1

### Access the System

Open your browser and navigate to the frontend URL.

Frontend: `https://<app-domain>`

API: `https://<api-domain>`

2

### Login

Use your admin credentials to log into the system.

3

### Upload Documents

Upload your first documents to start building your knowledge base.

- Supported formats: office documents, spreadsheets, presentations, Markdown, structured markup, and email files
- OCR support for scanned documents
- Automatic content extraction

4

### Test AI Queries

Send your first AI query to test the system.

```
# Example query
"What is the main topic of the uploaded documents?"
```

## Verify Checklist

Run these copy-tested checks after initial setup:

```
# 1) Containers and health
docker compose -f docker-compose/docker-compose.yml --env-file .env ps
curl -s https://<api-domain>/<health-endpoint>

# 2) Model server reachable from the backend
docker compose -f docker-compose/docker-compose.yml --env-file .env exec backend sh -c 'curl -s $VLLM_BASE_URL/v1/models'

# 3) Frontend reachability
curl -I https://<app-domain>
```

## Next Steps

Explore advanced features and customization options.

### Advanced Configuration

- User Management: Create users and assign roles
- Organization Setup: Configure organizational structure
- Security Settings: Configure authentication and encryption
- API Integration: Set up API access for applications

### Additional Resources

- [Deployment Guide](https://doc.raghim.com/deployment-guide.html) - Detailed deployment instructions
- [Integration Guide](https://doc.raghim.com/integration-guide.html) - API and widget integration
- [Security Guide](https://doc.raghim.com/security-guide.html) - Security configuration and compliance
- [Troubleshooting](https://doc.raghim.com/troubleshooting.html) - Common issues and solutions

### Support

Need help? Contact our support team:

- Email: contact@raghim.com
- Technical Support: Available for Enterprise customers
- Documentation: Comprehensive guides and references
