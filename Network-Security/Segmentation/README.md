# Network Segmentation

Validate zoning controls: VLANs, ACLs, firewalls, and microsegmentation policies.

## Methodology

1. From each zone, map reachable IPs/ports (ROE-limited)
2. Compare results to intended matrix (spreadsheet vs reality)
3. Prioritize paths to crown jewels (DC, DB, OT PLC)

## Example matrix

| Source → Dest | Expected | Test |
|---------------|----------|------|
| User VLAN → DB | DENY 1433 | `nc -zv db 1433` |
| App tier → Internet | ALLOW 443 | `curl -I https://example.com` |

## References

- IEC 62443 zones/conduits (OT) — see Cloud/OT cross-docs
- Zero trust — verify per-flow policy, not VLAN trust alone
