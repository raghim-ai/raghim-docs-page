# Troubleshooting Guide

Common issues and solutions for Raghim AI Enterprise Agent Platform

Triage Flow: Reproduce -> check health -> isolate service -> apply fix -> re-verify endpoint behavior.

## Connection Issues

### Site Can't Be Reached

Symptoms: "This site can't be reached" or "ERR_CONNECTION_REFUSED"

#### Solutions:

- Check if containers are running: `docker ps`
- Verify firewall settings (ports 80, 443)
- Use external IP for VM deployments
- Test from server: `curl -k https://<app-domain>/api/health`
- Check Docker binding: ensure containers bind to 0.0.0.0

### API Not Responding

Symptoms: Backend API returns timeout or connection errors

#### Solutions:

- Check backend container status: `docker logs raghim-backend`
- Verify database connections
- Check resource limits (CPU/Memory)
- Restart backend service
- Check network connectivity between containers

### WebSocket Connection Failed

Symptoms: Live chat or real-time features not working

#### Solutions:

- Check the live-chat WebSocket connection in your browser's network tab
- Verify proxy configuration in Nginx
- Check browser console for WebSocket errors
- Ensure WebSocket support in browser
- Check firewall for WebSocket ports

### Connector Failures

Symptoms: flows using external connectors fail, time out or return errors

#### Solutions:

- Check the logs: `docker compose -f docker-compose/docker-compose.yml --env-file .env logs --tail=100 backend worker`
- Set `EGRESS_NETWORK=true` in .env and re-run `./install.sh`, so the application has a route out
- Check that an organisation admin has turned the connector on in Security settings

## Performance Issues

### Slow AI Responses

Symptoms: AI responses take 10+ seconds

#### Solutions:

- Check the vLLM container is running: `docker compose -f docker-compose/docker-compose.yml -f docker-compose/docker-compose.gpu.yml --env-file .env --profile gpu ps`
- Check GPU availability: `nvidia-smi`
- Reduce model size or use quantized models
- Lower `VLLM_MAX_MODEL_LEN` if long contexts are not needed
- Pre-load self-hosted models before serving traffic

### High Memory Usage

Symptoms: System running out of memory

#### Solutions:

- Lower `CELERY_CONCURRENCY`: each document worker process loads its own copy of the embedding model (about 2.5 GB)
- Use a smaller `VLLM_MODEL`
- Increase system RAM

### Slow Document Processing

Symptoms: Document upload and processing takes too long

#### Solutions:

- Check pgvector container status
- Verify embedding model is loaded
- Use faster embedding models
- Check disk I/O performance
- Optimize chunking strategy

## Deployment Issues

### Docker Compose Fails

Symptoms: Containers fail to start or exit immediately

#### Solutions:

- Check Docker version: `docker --version`
- Verify Docker Compose version: `docker compose version`
- Check available disk space
- Review container logs: `docker compose -f docker-compose/docker-compose.yml --env-file .env logs`
- Check port conflicts

### Image Pull Failed

Symptoms: `install.sh` or `docker compose up` fails while pulling container images

#### Solutions:

- Verify the host can reach Docker Hub (needed at install and upgrade, not at runtime)
- Check available disk space
- Re-run `docker compose -f docker-compose/docker-compose.yml --env-file .env pull`
- Check Docker daemon status
- Restart Docker service if needed

### Environment Configuration

Symptoms: Services start but behave unexpectedly

#### Solutions:

- Check .env file syntax
- Verify all required variables are set
- Check variable values and formats
- Use interactive installer for proper setup
- Review environment variable documentation

### Document Processing Stalled

Symptoms: Uploaded documents remain in "processing" state indefinitely

#### Solutions:

- Check worker container: `docker logs raghim-worker`
- Verify worker is running: `docker ps | grep raghim-worker`
- Check Redis connectivity from worker (Celery uses Redis as broker)
- Restart worker: `docker restart raghim-worker`
- Verify embedding model availability in worker logs
- Check available disk space: `df -h`

## Database Issues

### PostgreSQL Connection Failed

Symptoms: Database connection errors in logs

#### Solutions:

- Check PostgreSQL container: `docker logs raghim-postgres`
- Verify database credentials in .env
- Check database initialization
- Verify network connectivity
- Check database disk space

### Redis Connection Issues

Symptoms: Cache operations failing

#### Solutions:

- Check Redis container: `docker logs raghim-redis`
- Verify Redis password configuration
- Check Redis memory usage
- Restart Redis container
- Check Redis persistence settings

### pgvector / Vector Search Issues

Symptoms: Vector search not working or returning no results

#### Solutions:

- pgvector runs inside PostgreSQL — check: `docker logs raghim-postgres`
- Verify PostgreSQL is healthy: `docker ps | grep raghim-postgres`
- Check pgvector extension is installed: connect to the database and run `SELECT * FROM pg_extension WHERE extname = 'vector';`
- Verify embedding model is loaded and accessible
- Check collection initialisation in the backend logs: `docker logs raghim-backend`
- Note: there is no separate vector database container — pgvector is part of the PostgreSQL service

## GPU Issues

### Model Server Keeps Restarting

Symptoms: the raghim-vllm container restarts and the backend never becomes healthy

#### Solutions:

- Read the log: `docker logs raghim-vllm --tail 50`
- Model not found: load the weights of `VLLM_MODEL` into the `vllm_models` volume (see the Deployment Guide)

### GPU Not Detected

Symptoms: System falls back to CPU processing

#### Solutions:

- Install NVIDIA Docker runtime
- Check GPU availability: `nvidia-smi`
- Verify CUDA installation
- Check `VLLM_BASE_URL` in .env
- Check Docker GPU support: `docker run --rm --gpus all nvidia/cuda:12.0.0-base-ubuntu22.04 nvidia-smi`

### GPU Memory Issues

Symptoms: CUDA out of memory errors

#### Solutions:

- Lower `VLLM_GPU_MEMORY_UTILIZATION` or `VLLM_MAX_MODEL_LEN`
- Use a smaller or quantised `VLLM_MODEL`
- Check GPU memory usage: `nvidia-smi`
- Restart containers to clear GPU memory

### Self-Hosted Inference Service Not Starting

Symptoms: Self-hosted LLM service not accessible after enabling the GPU profile

#### Solutions:

- Verify the GPU profile is running: `docker compose -f docker-compose/docker-compose.yml -f docker-compose/docker-compose.gpu.yml --env-file .env --profile gpu ps`
- Check NVIDIA Docker runtime is installed and detected
- Check firewall settings
- Verify `VLLM_BASE_URL` in `.env` points at the vLLM service

## Authentication Issues

### Login Failed

Symptoms: Cannot log in with valid credentials

#### Solutions:

- Check user account status in database
- Verify password hashing
- Check JWT secret configuration
- Review authentication logs
- Reset user password if needed

### Token Expired

Symptoms: "Token expired" errors

#### Solutions:

- Check JWT expiration settings
- Sign in again (sessions are not refreshed)
- Verify system clock synchronization
- Check JWT secret key consistency
- Check the organisation’s session timeout

### Permission Denied

Symptoms: Access denied for valid users

#### Solutions:

- Check user role and permissions
- Verify organization membership
- Check resource access policies
- Review RBAC configuration
- Update user permissions if needed

### SSO Login Failed

Symptoms: OIDC login redirects fail, return errors, or loop back to login page

#### Solutions:

- Verify `SSO_ENABLED=true` in .env, and that the user’s email domain is in `SSO_ALLOWED_EMAIL_DOMAINS` (leaving it empty admits every account at your identity provider)
- Check `SSO_OIDC_DISCOVERY_URL` is reachable from inside the backend container
- Confirm `SSO_CLIENT_ID` and `SSO_CLIENT_SECRET` match your identity provider settings
- Ensure the redirect URI registered in your IdP matches the platform's SSO callback route
- Review backend logs for OIDC errors: `docker logs raghim-backend`
- Verify your IdP is accessible from the server network (not blocked by firewall)

## Diagnostic Tools

Use these built-in tools to diagnose and resolve issues:

### Health Check Script

```
# Run comprehensive health check
./scripts/health_check.sh
```

Checks all services, endpoints, and provides status information.

### Manual Backup

```
./scripts/backup_now.sh
```

### Export a Backup

```
./scripts/export_backup.sh --list
./scripts/export_backup.sh <destination-folder>
```

### Service Logs

```
./scripts/logs.sh backend --errors
```

Tip: Run diagnostic tools regularly to identify potential issues before they become problems. All tools provide detailed output and recommendations for resolution.

## Getting Additional Help

If you're still experiencing issues after trying the solutions above:

### Enterprise Support

For Enterprise customers with active support contracts:

- Email: contact@raghim.com
- Priority technical support
- Direct access to engineering team
- Custom solutions and configurations

### Documentation Resources

Additional resources for troubleshooting:

- [Deployment Guide](https://doc.raghim.com/deployment-guide.html)
- [API Reference](https://doc.raghim.com/api-reference.html)
- [Security Guide](https://doc.raghim.com/security-guide.html)
- Error code reference

### Community Support

For general questions and community help:

- GitHub Issues (for documentation)
- Enterprise user community
- Best practices sharing
- Feature requests
