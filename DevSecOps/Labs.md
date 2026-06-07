# DevSecOps — Labs

## Vulnerable pipelines

| Repo | Focus |
|------|-------|
| [GoatCI/CD](https://github.com/Checkmarx/GoatCI) | Insecure workflow patterns |
| OWASP WrongSecrets | Secrets in K8s/CI contexts |
| [Damn Vulnerable GitHub Actions](https://github.com/marketplace/actions) — search community labs | Workflow injection |

## Self-hosted lab

1. Fork a sample app with GitHub Actions
2. Add Semgrep + Gitleaks + Trivy jobs
3. Introduce intentional vulnerable dependency (`lodash@4.17.4`)
4. Tune gate to fail on Critical only
5. Add Cosign signing on release tag

## Exercise goals

- [ ] Block commit containing fake AWS key
- [ ] Generate SBOM with Syft on container build
- [ ] Fix workflow injection in `pull_request_target` example
- [ ] Document one false positive suppression with justification

## References

- GitHub Actions security hardening — https://docs.github.com/en/actions/security-guides
