# Complete Setup Guide

## Overview
This project demonstrates a production-grade GitLab CI/CD pipeline 
integrating the following tools:

| Tool | Purpose |
|---|---|
| **GitLab CI/CD** | Pipeline orchestration |
| **HashiCorp Vault** | Secrets management |
| **SonarQube** | Code quality & security analysis |
| **JFrog Artifactory** | Artifact storage & management |
| **Docker** | Containerization |

---

## Architecture

Developer pushes code
│
▼
┌─────────────────────────────────────────┐
│           GitLab CI/CD Pipeline          │
│                                          │
│  ┌─────────┐     ┌─────────────────┐    │
│  │  Build  │────▶│  Fetch Secrets  │    │
│  │  Stage  │     │  (Vault)        │    │
│  └─────────┘     └────────┬────────┘    │
│                            │             │
│  ┌─────────────────────────▼────────┐   │
│  │         Test & Scan Stage         │   │
│  │         (SonarQube)               │   │
│  └─────────────────────┬────────────┘   │
│                          │               │
│  ┌───────────────────────▼──────────┐   │
│  │         Package & Publish         │   │
│  │         (JFrog Artifactory)       │   │
│  └───────────────────────────────────┘   │
└─────────────────────────────────────────┘

---

## Prerequisites

Before running this pipeline make sure you have the following installed:

- Docker & Docker Compose
- GitLab account (free tier works)
- JFrog Cloud account (free tier works) or local Artifactory
- SonarQube (local Docker or SonarCloud free tier)
- HashiCorp Vault (local Docker for demo)

---

## Quick Start — Local Setup

### Step 1 — Clone the Repository

```bash
git clone https://github.com/reachprasath/cicd-gitlab-vault-sonarqube-jfrog.git
cd cicd-gitlab-vault-sonarqube-jfrog
```

### Step 2 — Start All Services

```bash
docker-compose up -d
```

This starts:
- ✅ Node.js demo app on `http://localhost:3000`
- ✅ Vault on `http://localhost:8200`
- ✅ SonarQube on `http://localhost:9000`
- ✅ JFrog Artifactory on `http://localhost:8082`

### Step 3 — Initialize Vault

```bash
# Set environment
export VAULT_ADDR='http://127.0.0.1:8200'
export VAULT_TOKEN='myroot'

# Enable secrets engine
vault secrets enable -path=secret kv-v2

# Store all secrets
vault kv put secret/cicd/app APP_VERSION="1.0.0" ENV="production"
vault kv put secret/database/config DB_HOST="postgres" DB_USER="appuser" DB_PASS="supersecret"
vault kv put secret/jfrog/config JFROG_USER="admin" JFROG_API_KEY="your-key"
vault kv put secret/sonarqube/config SONAR_TOKEN="your-token" SONAR_HOST_URL="http://sonarqube-server:9000"
```

### Step 4 — Configure GitLab CI/CD Variables

Go to your GitLab repo → **Settings** → **CI/CD** → **Variables** and add:

| Variable | Value | Protected |
|---|---|---|
| `VAULT_ADDR` | `http://your-vault-server:8200` | ✅ Yes |
| `VAULT_TOKEN` | `your-vault-token` | ✅ Yes |
| `JFROG_URL` | `http://your-artifactory:8082` | ✅ Yes |
| `SONAR_HOST_URL` | `http://your-sonarqube:9000` | ✅ Yes |

> ⚠️ Never hardcode credentials in `.gitlab-ci.yml` or any source file.
> Always use Vault or GitLab CI/CD protected variables.

### Step 5 — Push to GitLab & Trigger Pipeline

```bash
git add .
git commit -m "feat: initial pipeline setup"
git push origin main
```

---

## Pipeline Stages Explained

### 🔨 Build
- Installs Node.js dependencies
- Runs unit tests
- Builds the Docker image

### 🔐 Secrets
- Authenticates to Vault
- Fetches all required credentials
- Injects as environment variables

### 🔍 Code Quality
- Runs SonarQube scanner
- Checks Quality Gate result
- Fails pipeline if quality gate not met

### 📦 Publish
- Packages the application
- Authenticates to JFrog Artifactory
- Uploads artifact with build metadata

---

## Folder Structure

cicd-gitlab-vault-sonarqube-jfrog/
│
├── .gitlab-ci.yml                  # Main pipeline definition
├── docker-compose.yml              # Local stack setup
├── README.md                       # Project overview
│
├── app/                            # Node.js demo application
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
│
├── vault/                          # Vault policies & setup
│   ├── vault-policy.hcl
│   └── vault-setup.md
│
├── sonarqube/                      # SonarQube configuration
│   ├── sonar-project.properties
│   └── sonarqube-setup.md
│
├── jfrog/                          # JFrog Artifactory config
│   ├── jfrog-setup.md
│   └── config.yml
│
└── docs/                           # Architecture & setup guide
└── setup-guide.md

---

## Troubleshooting

| Issue | Solution |
|---|---|
| Vault connection refused | Check `VAULT_ADDR` and ensure Vault container is running |
| SonarQube quality gate failed | Review code issues in SonarQube UI at port 9000 |
| JFrog upload failed | Verify API key and repository name in Artifactory |
| Docker build failed | Check Dockerfile and ensure Node.js app has no syntax errors |

---

## Author
**Prasath M** — Senior Technical Trainer, DevOps & Cloud
- 🔗 [LinkedIn](https://www.linkedin.com/in/reachprasath)
- 🐙 [GitHub](https://github.com/reachprasath)
