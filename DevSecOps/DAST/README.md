# DAST — Dynamic Application Security Testing

Test running applications for runtime vulnerabilities (XSS, SQLi, auth flaws).

## Pipeline pattern

- Deploy to **staging** on merge to `main`
- Run ZAP baseline (passive) on every deploy
- Full ZAP scan weekly or pre-release

```bash
zap-baseline.py -t https://staging.app.example -r report.html
```

## Limitations

- Cannot replace manual business logic testing
- Requires stable test accounts and scope definition

## References

- OWASP ZAP — https://www.zaproxy.org/
