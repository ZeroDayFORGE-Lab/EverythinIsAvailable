# DevSecOps — Cheatsheet

## Semgrep

```bash
semgrep --config p/owasp-top-ten .
semgrep --config p/ci .
```

## Trivy

```bash
trivy fs .
trivy image myapp:latest
trivy config .
```

## Gitleaks

```bash
gitleaks detect --source . -v
```

## Checkov

```bash
checkov -d terraform/
checkov -f deployment.yaml
```

## OWASP ZAP baseline (CI)

```bash
docker run -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py \
  -t https://staging.example.com -r zap-report.html
```

## Cosign sign

```bash
cosign sign --yes myregistry.io/app@sha256:...
cosign verify myregistry.io/app@sha256:... \
  --certificate-identity-regexp=.* --certificate-oidc-issuer-regexp=.*
```

## GitHub Actions hardening

```yaml
permissions:
  contents: read
# Pin: uses: actions/checkout@<full_sha>
```
