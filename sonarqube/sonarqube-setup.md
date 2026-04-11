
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
