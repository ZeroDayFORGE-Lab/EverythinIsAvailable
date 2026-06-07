# DevSecOps — Methodology

## 1 — Pipeline inventory

- List all repos, workflows, runners (shared vs self-hosted)
- Map build → test → scan → deploy stages
- Identify secrets, OIDC, and deployment credentials

## 2 — Threat model the pipeline

| Threat | Control |
|--------|---------|
| Poisoned dependency | SCA + lockfiles |
| Secret in git | Pre-commit + CI secrets scan |
| Workflow injection | Pin actions to SHA; validate `pull_request_target` |
| Unsigned images | Cosign sign + policy admission |
| IaC misconfig | Checkov/tfsec on Terraform |

## 3 — Implement scanners (order)

1. **Secrets** — fastest feedback, high signal
2. **SCA** — Trivy, Dependabot, Snyk
3. **SAST** — Semgrep, CodeQL
4. **IaC** — Checkov on `*.tf`, K8s YAML
5. **DAST** — OWASP ZAP baseline on staging (scheduled)
6. **Container** — Trivy/Grype on built images

## 4 — Quality gates

- Block merge on Critical/High with exploit path
- WARN on Medium; SLA tracking in DefectDojo/Jira
- SBOM artifact archived per release

## 5 — Measure

- Mean time to remediate CVE by severity
- % repos with full scan stack
- False positive rate per tool (tune monthly)

## References

- OWASP DevSecOps — https://owasp.org/www-project-devsecops-guideline/
- SLSA framework — https://slsa.dev/
