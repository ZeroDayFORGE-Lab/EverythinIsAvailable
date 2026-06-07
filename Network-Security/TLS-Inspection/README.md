# TLS Inspection

Assess TLS configuration, downgrade attacks, and enterprise SSL inspection deployments.

## Server assessment

```bash
testssl.sh https://target.example
sslyze --regular target.example
```

## Client validation tests

- Expired certificate acceptance
- Self-signed trust on mobile/desktop
- TLS 1.0/1.1 still enabled

## Enterprise MITM (blue team)

Document privacy and legal review before deploying SSL inspection proxies. Exempt health, banking, and certificate-pinned apps per policy.

## References

- Mozilla SSL Configuration Generator — https://ssl-config.mozilla.org/
- CIS TLS benchmarks
