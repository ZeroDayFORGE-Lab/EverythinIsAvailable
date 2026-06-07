# Network Security — Methodology

## Phase 1 — Architecture review

- Collect network diagrams, firewall rules, VLAN assignments
- Identify trust zones (user, server, management, OT)
- Document allowed paths: ingress, egress, east-west

## Phase 2 — Discovery

```bash
nmap -sn 10.10.0.0/16
nmap -sS -sV -O -p- <target> -oA scan
```

- Passive: Zeek/Suricata logs, NetFlow baselines
- Active: only within ROE scope

## Phase 3 — Vulnerability & misconfiguration

- Test segmentation: can workstation A reach DB subnet on 1433?
- Protocol-specific: SMB signing, LDAP signing, TLS versions
- Wireless: rogue AP, PMF, enterprise EAP misconfig

## Phase 4 — Exploitation (authorized)

- Demonstrate lateral path with minimal impact proof
- NTLM relay, pass-the-hash across segment boundary
- DNS tunneling exfil simulation

## Phase 5 — Detection validation

- Confirm SIEM/IDS alerts fire for test activity
- Tune rules per [Detection-Engineering](../Detection-Engineering/README.md)

## References

- PTES — Network penetration testing phases
- MITRE ATT&CK — Lateral Movement — https://attack.mitre.org/tactics/TA0008/
