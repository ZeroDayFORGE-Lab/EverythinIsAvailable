# DNS Security

DNS as attack vector: tunneling, spoofing, cache poisoning, and exfiltration detection.

## Offensive indicators (authorized testing)

- High-entropy subdomains: `aaaaBASE64data.example.com`
- Excessive TXT queries
- NXDOMAIN ratio anomalies

## Detection query (Zeek dns.log)

```bash
cat dns.log | awk '$9 > 50 {print}'  # query length threshold — tune per env
```

## Defensive controls

- DNSSEC validation
- Split-horizon DNS for internal zones
- Block outbound DNS except approved resolvers

## References

- [Threat-Hunting DNS](../Threat-Hunting/README.md)
- RFC 7873 — DNSSEC
