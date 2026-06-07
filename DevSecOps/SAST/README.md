# SAST — Static Application Security Testing

Analyze source code without execution to find injection flaws, weak crypto, and dangerous APIs.

## Example — Semgrep custom rule

```yaml
rules:
  - id: hardcoded-aws-key
    pattern: '"AKIA[0-9A-Z]{16}"'
    message: Possible AWS access key
    severity: ERROR
    languages: [python, javascript]
```

```bash
semgrep --config rule.yaml src/
```

## CI integration

Run on every PR; scope to changed files for speed (`semgrep ci`).

## References

- Semgrep registry — https://semgrep.dev/r
