# DevSecOps

Shift-left security: integrating SAST, DAST, SCA, secrets detection, and supply chain controls into CI/CD pipelines.

## Scope

- Pipeline design and hardening (GitHub Actions, GitLab CI, Jenkins)
- Automated security gates without blocking velocity
- Artifact signing, SBOM, and dependency governance
- Infrastructure-as-code security (Terraform, Kubernetes manifests)

## Prerequisites

- CI/CD admin access on a test repository
- Familiarity with YAML pipelines and container builds
- OWASP DevSecOps Guideline awareness

## Topic index

| Folder | Focus |
|--------|-------|
| [SAST/](SAST/README.md) | Static application security testing |
| [DAST/](DAST/README.md) | Dynamic scanning in pipeline |
| [SCA/](SCA/README.md) | Dependency vulnerability analysis |
| [Secrets-Scanning/](Secrets-Scanning/README.md) | Gitleaks, TruffleHog |
| [CI-CD-Hardening/](CI-CD-Hardening/README.md) | Workflow security |
| [Supply-Chain/](Supply-Chain/README.md) | Sigstore, provenance, SBOM |

## Core documents

[Methodology.md](Methodology.md) · [Cheatsheet.md](Cheatsheet.md) · [Tools.md](Tools.md) · [References.md](References.md) · [Labs.md](Labs.md) · [Practice.md](Practice.md)

## Quick example — Gitleaks in GitHub Actions

```yaml
- uses: gacts/gitleaks@v2
  env:
    GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

Fails build when credentials are committed to git history.

## References

- OWASP DevSecOps Guideline — https://owasp.org/www-project-devsecops-guideline/
