# CI/CD Hardening

Secure build systems against workflow injection, privilege escalation, and artifact tampering.

## GitHub Actions checklist

- [ ] `permissions: contents: read` default; elevate per job
- [ ] Pin third-party actions to full commit SHA
- [ ] Never use `pull_request_target` with untrusted checkout + script
- [ ] OIDC to cloud — no long-lived cloud keys in secrets
- [ ] Separate environments with protection rules on `production`

## Dangerous pattern (do not copy)

```yaml
on: pull_request_target
jobs:
  bad:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ github.event.pull_request.head.ref }}  # untrusted fork code
      - run: make test  # RCE if Makefile from fork is malicious
```

## References

- GitHub Actions security guides — https://docs.github.com/en/actions/security-guides
