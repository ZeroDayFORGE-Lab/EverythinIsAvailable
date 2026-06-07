# SCA — Software Composition Analysis

Identify vulnerable third-party libraries in lockfiles and container images.

## Example — pip-audit

```bash
pip-audit -r requirements.txt
```

## Example — Trivy filesystem

```bash
trivy fs --severity HIGH,CRITICAL .
```

## Policy

- Pin dependencies in lockfiles (`package-lock.json`, `poetry.lock`)
- Auto-PR from Dependabot/Renovate with CI verification
- Track EPSS/CISA KEV for prioritization

## References

- OWASP Dependency-Check — https://owasp.org/www-project-dependency-check/
