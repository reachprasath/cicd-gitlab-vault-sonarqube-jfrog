
# HashiCorp Vault Setup Guide

## What is Vault?
HashiCorp Vault is a secrets management tool used to securely store and 
access sensitive data such as API keys, passwords, and certificates.
In this pipeline, Vault injects secrets into the CI/CD stages 
so that **no credentials are hardcoded** anywhere in the codebase.

---

## Prerequisites
- Docker installed
- GitLab CI/CD configured
- Vault CLI installed (optional for local testing)

---

## Step 1 — Start Vault in Docker

```bash
docker run -d \
  --name vault-server \
  --cap-add=IPC_LOCK \
  -e VAULT_DEV_ROOT_TOKEN_ID=myroot \
  -e VAULT_DEV_LISTEN_ADDRESS=0.0.0.0:8200 \
  -p 8200:8200 \
  hashicorp/vault:latest
```

> ⚠️ This runs Vault in **dev mode** — for demo/training purposes only.
> Use a production-hardened setup for real environments.

---

## Step 2 — Set Environment Variable

```bash
export VAULT_ADDR='http://127.0.0.1:8200'
export VAULT_TOKEN='myroot'
```

---

## Step 3 — Enable KV Secrets Engine

```bash
vault secrets enable -path=secret kv-v2
```

---

## Step 4 — Store Secrets

```bash
# Store CI/CD secrets
vault kv put secret/cicd/app \
  APP_VERSION="1.0.0" \
  ENV="production"

# Store database credentials
vault kv put secret/database/config \
  DB_HOST="postgres-server" \
  DB_USER="appuser" \
  DB_PASS="supersecret"

# Store JFrog credentials
vault kv put secret/jfrog/config \
  JFROG_USER="deployer" \
  JFROG_API_KEY="your-api-key-here"

# Store SonarQube token
vault kv put secret/sonarqube/config \
  SONAR_TOKEN="your-sonar-token-here"
```

---

## Step 5 — Apply Policy

```bash
# Write the policy
vault policy write cicd-policy vault-policy.hcl

# Create a token with this policy
vault token create -policy=cicd-policy
```

---

## Step 6 — Verify Secret Access

```bash
vault kv get secret/cicd/app
vault kv get secret/database/config
```

---

## How Vault Integrates in the Pipeline

GitLab CI/CD Job
│
▼
Authenticate with Vault (using CI token)
│
▼
Fetch secrets at runtime (DB creds, API keys)
│
▼
Inject as environment variables into job
│
▼
App runs with secrets — nothing hardcoded

---

## References
- [Vault Documentation](https://developer.hashicorp.com/vault/docs)
- [Vault Docker Hub](https://hub.docker.com/r/hashicorp/vault)
