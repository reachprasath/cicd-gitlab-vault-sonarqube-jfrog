# JFrog Artifactory Setup Guide

## What is JFrog Artifactory?
JFrog Artifactory is a universal artifact repository manager that stores
and manages build outputs such as:
- 📦 npm packages
- ☕ Java JARs
- 🐳 Docker images
- 📁 Generic files and binaries

In this pipeline, every successful build artifact is **published to 
Artifactory**, making it available for deployment and audit.

---

## Prerequisites
- Docker installed
- GitLab CI/CD configured
- JFrog credentials stored in Vault

---

## Step 1 — Start JFrog Artifactory in Docker

```bash
docker run -d \
  --name artifactory-server \
  -p 8081:8081 \
  -p 8082:8082 \
  releases-docker.jfrog.io/jfrog/artifactory-oss:latest
```

> ⏳ Wait 3-5 minutes for Artifactory to fully start.

---

## Step 2 — Access Artifactory UI

URL   : http://localhost:8082
Login : admin
Pass  : password

> ⚠️ Change the default password on first login.

---

## Step 3 — Create a Repository

1. Go to **Administration** → **Repositories** → **Add Repository**
2. Select **Local Repository**
3. Choose package type: **npm**
4. Set Repository Key: `cicd-demo-npm`
5. Click **Save & Finish**

---

## Step 4 — Generate an API Key

1. Go to **User Management** → **Users**
2. Click on your user → **Generate API Key**
3. Copy the API Key
4. Store it in Vault:

```bash
vault kv put secret/jfrog/config \
  JFROG_USER="admin" \
  JFROG_API_KEY="your-api-key-here" \
  JFROG_URL="http://artifactory-server:8082/artifactory"
```

---

## Step 5 — Configure npm to use Artifactory

```bash
# Set Artifactory as npm registry
npm config set registry http://localhost:8082/artifactory/api/npm/cicd-demo-npm/

# Authenticate
curl -u admin:your-api-key \
  http://localhost:8082/artifactory/api/npm/cicd-demo-npm/auth/cicd-demo-app
```

---

## Step 6 — Install JFrog CLI

```bash
# Linux/Mac
curl -fL https://install-cli.jfrog.io | sh

# Verify installation
jf --version
```

---

## How JFrog Integrates in the Pipeline

Build stage completes successfully
│
▼
Fetch JFROG credentials from Vault
│
▼
JFrog CLI authenticates to Artifactory
│
▼
npm pack → creates .tgz artifact
│
▼
jf rt upload → publishes to Artifactory
│
▼
Artifact stored with build info
│
▼
Available for deployment / audit ✅

---

## Artifact Naming Convention

cicd-demo-app-{version}-{build_number}.tgz
Example:
cicd-demo-app-1.0.0-42.tgz

---

## References
- [JFrog Artifactory Documentation](https://jfrog.com/help/r/jfrog-artifactory-documentation)
- [JFrog CLI Documentation](https://jfrog.com/help/r/jfrog-cli)
- [JFrog Docker Hub](https://hub.docker.com/r/releases-docker.jfrog.io/jfrog/artifactory-oss)
