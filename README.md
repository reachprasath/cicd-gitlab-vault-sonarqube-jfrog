# cicd-gitlab-vault-sonarqube-jfrog

# 🚀 GitLab CI/CD Pipeline
### Integrating HashiCorp Vault | SonarQube | JFrog Artifactory

![GitLab](https://img.shields.io/badge/GitLab-FC6D26?style=flat&logo=gitlab&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![Vault](https://img.shields.io/badge/Vault-FFEC6E?style=flat&logo=vault&logoColor=black)
![SonarQube](https://img.shields.io/badge/SonarQube-4E9BCD?style=flat&logo=sonarqube&logoColor=white)
![JFrog](https://img.shields.io/badge/JFrog-41BF47?style=flat&logo=jfrog&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)

---

## 📌 About This Project

This project demonstrates a **production-grade CI/CD pipeline** built for 
corporate training purposes. It showcases how modern DevOps teams integrate 
secrets management, code quality gates, and artifact management into a 
single automated pipeline.

> Built and maintained by **Prasath M** — Senior Technical Trainer, DevOps & Cloud

---

## 🏗️ Pipeline Architecture

```
Developer pushes code to GitLab
              │
              ▼
┌─────────────────────────────────────────────┐
│              GitLab CI/CD Pipeline            │
│                                               │
│  ┌──────────┐                                 │
│  │  BUILD   │  npm install → npm test         │
│  └────┬─────┘                                 │
│       │                                       │
│  ┌────▼─────┐                                 │
│  │ SECRETS  │  Fetch credentials from Vault   │
│  └────┬─────┘                                 │
│       │                                       │
│  ┌────▼──────────┐                            │
│  │ CODE QUALITY  │  SonarQube scan            │
│  │               │  Quality Gate check        │
│  └────┬──────────┘                            │
│       │                                       │
│  ┌────▼─────┐                                 │
│  │ PUBLISH  │  npm pack → JFrog Artifactory   │
│  └──────────┘                                 │
└─────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Tool | Role | Port |
|---|---|---|
| **GitLab CI/CD** | Pipeline orchestration | — |
| **Node.js** | Demo application | 3000 |
| **HashiCorp Vault** | Secrets management | 8200 |
| **SonarQube** | Code quality & security | 9000 |
| **JFrog Artifactory** | Artifact repository | 8082 |
| **Docker** | Containerization | — |

---

## 📁 Folder Structure

```
cicd-gitlab-vault-sonarqube-jfrog/
│
├── .gitlab-ci.yml                  # Pipeline definition
├── docker-compose.yml              # Local stack setup
├── README.md                       # You are here
│
├── app/                            # Node.js demo application
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
│
├── vault/                          # Secrets management
│   ├── vault-policy.hcl
│   └── vault-setup.md
│
├── sonarqube/                      # Code quality config
│   ├── sonar-project.properties
│   └── sonarqube-setup.md
│
├── jfrog/                          # Artifact management
│   ├── config.yml
│   └── jfrog-setup.md
│
└── docs/                           # Architecture & guides
    └── setup-guide.md
```

---

## ⚡ Quick Start

### Step 1 — Clone the Repository
```bash
git clone https://github.com/reachprasath/cicd-gitlab-vault-sonarqube-jfrog.git
cd cicd-gitlab-vault-sonarqube-jfrog
```

### Step 2 — Start All Services
```bash
docker-compose up -d
```

| Service | URL |
|---|---|
| Demo App | http://localhost:3000 |
| Vault UI | http://localhost:8200 |
| SonarQube UI | http://localhost:9000 |
| Artifactory UI | http://localhost:8082 |

### Step 3 — Initialize Vault Secrets
```bash
export VAULT_ADDR='http://127.0.0.1:8200'
export VAULT_TOKEN='myroot'

vault secrets enable -path=secret kv-v2

vault kv put secret/cicd/app \
  APP_VERSION="1.0.0" ENV="production"

vault kv put secret/sonarqube/config \
  SONAR_TOKEN="your-token" \
  SONAR_HOST_URL="http://sonarqube-server:9000"

vault kv put secret/jfrog/config \
  JFROG_USER="admin" \
  JFROG_API_KEY="your-api-key"
```

### Step 4 — Set GitLab CI/CD Variables
Go to GitLab repo → **Settings** → **CI/CD** → **Variables**

| Variable | Description | Protected |
|---|---|---|
| `VAULT_ADDR` | Vault server URL | ✅ |
| `VAULT_TOKEN` | Vault root token | ✅ |
| `JFROG_URL` | Artifactory URL | ✅ |
| `SONAR_HOST_URL` | SonarQube URL | ✅ |

### Step 5 — Push & Trigger Pipeline
```bash
git add .
git commit -m "feat: trigger pipeline"
git push origin main
```

---

## 📋 Pipeline Stages

### 🔨 Stage 1 — Build
- Installs Node.js dependencies
- Runs unit tests
- Fails fast if tests don't pass

### 🔐 Stage 2 — Secrets
- Authenticates to HashiCorp Vault
- Fetches credentials at runtime
- No hardcoded secrets anywhere

### 🔍 Stage 3 — Code Quality
- Runs SonarQube scanner
- Checks Quality Gate result
- Blocks pipeline if quality gate fails

### 📦 Stage 4 — Publish
- Packages the application
- Uploads artifact to JFrog Artifactory
- Stores build metadata for audit

---

## 🔐 Security Highlights

- ✅ Zero hardcoded credentials
- ✅ All secrets fetched from Vault at runtime
- ✅ Pipeline blocked on quality gate failure
- ✅ Artifacts versioned and traceable
- ✅ Docker images built from minimal alpine base

---

## 📚 Detailed Setup Guides

- [Vault Setup Guide](vault/vault-setup.md)
- [SonarQube Setup Guide](sonarqube/sonarqube-setup.md)
- [JFrog Setup Guide](jfrog/jfrog-setup.md)
- [Complete Setup Guide](docs/setup-guide.md)

---

## 👨‍💻 Author

**Prasath M** — Senior Technical Trainer | DevOps & Cloud

[![LinkedIn](https://img.shields.io/badge/LinkedIn-reachprasath-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/reachprasath)
[![GitHub](https://img.shields.io/badge/GitHub-reachprasath-181717?style=flat&logo=github&logoColor=white)](https://github.com/reachprasath)
```

---
