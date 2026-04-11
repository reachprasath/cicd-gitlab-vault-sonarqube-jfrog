
# vault-policy.hcl
# Policy for CI/CD pipeline to access secrets

# Allow read access to CI/CD secrets path
path "secret/data/cicd/*" {
  capabilities = ["read", "list"]
}

# Allow read access to database credentials
path "secret/data/database/*" {
  capabilities = ["read"]
}

# Allow read access to JFrog credentials
path "secret/data/jfrog/*" {
  capabilities = ["read"]
}

# Allow read access to SonarQube token
path "secret/data/sonarqube/*" {
  capabilities = ["read"]
}

# Deny all other paths by default
path "*" {
  capabilities = ["deny"]
}
