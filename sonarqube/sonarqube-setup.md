
# SonarQube Setup Guide

## What is SonarQube?
SonarQube is a code quality and security analysis tool that scans your 
source code for:
- 🐛 Bugs
- 🔐 Security vulnerabilities
- 🔁 Code duplications
- 📏 Code smells and maintainability issues

In this pipeline, SonarQube runs automatically on every commit 
and **blocks the pipeline if quality gate fails.**

---

## Prerequisites
- Docker installed
- GitLab CI/CD configured
- SonarQube token (stored securely in Vault)

---

## Step 1 — Start SonarQube in Docker

```bash
docker run -d \
  --name sonarqube-server \
  -e SONAR_ES_BOOTSTRAP_CHECKS_DISABLE=true \
  -p 9000:9000 \
  sonarqube:community
```

> ⏳ Wait 2-3 minutes for SonarQube to fully start.

---

## Step 2 — Access SonarQube UI

URL   : http://localhost:9000
Login : admin
Pass  : admin

> ⚠️ Change the default password on first login.

---

## Step 3 — Create a Project

1. Click **"Create Project"** → **"Manually"**
2. Set **Project Key:** `cicd-demo-app`
3. Set **Display Name:** `CI/CD Demo App`
4. Click **"Set Up"**

---

## Step 4 — Generate a Token

1. Go to **My Account** → **Security**
2. Click **"Generate Token"**
3. Name it `gitlab-cicd-token`
4. Copy the token
5. Store it in Vault:

```bash
vault kv put secret/sonarqube/config \
  SONAR_TOKEN="your-token-here" \
  SONAR_HOST_URL="http://sonarqube-server:9000"
```

---

## Step 5 — Configure Quality Gate

1. Go to **Quality Gates** in SonarQube UI
2. Use the default **"Sonar way"** gate or create a custom one
3. Recommended conditions:
   - Coverage < 80% → **Fail**
   - Duplicated Lines > 3% → **Fail**
   - Maintainability Rating worse than A → **Fail**

---

## How SonarQube Integrates in the Pipeline

Code pushed to GitLab
│
▼
GitLab CI triggers SonarQube stage
│
▼
Fetches SONAR_TOKEN from Vault
│
▼
Runs sonar-scanner on source code
│
▼
Results sent to SonarQube server
│
▼
Quality Gate checked
│
┌────┴────┐
PASS ✅   FAIL ❌
│          │
Continue    Pipeline
pipeline    blocked

---

## References
- [SonarQube Documentation](https://docs.sonarsource.com/sonarqube/latest)
- [SonarQube Docker Hub](https://hub.docker.com/_/sonarqube)
- [SonarScanner for Node.js](https://docs.sonarsource.com/sonarqube/latest/analyzing-source-code/scanners/sonarscanner)
