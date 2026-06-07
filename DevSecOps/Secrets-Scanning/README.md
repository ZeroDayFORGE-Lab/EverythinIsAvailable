# Secrets Scanning

Detect committed credentials before they reach production git history.

## Gitleaks

```bash
gitleaks detect --source . --verbose
```

## Pre-commit hook

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.18.4
    hooks:
      - id: gitleaks
```

## Response

1. Rotate credential immediately
2. Purge from history (`git filter-repo`) if not yet public
3. Add pattern to custom rules if org-specific format

## References

- Gitleaks — https://github.com/gitleaks/gitleaks
