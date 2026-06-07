# Network Security

Offensive and defensive reference for network-layer attacks, protocol abuse, wireless security, and segmentation validation.

> **Authorized use only.** Test only networks and systems you own or have written permission to assess.

## Scope

- Protocol attacks (TCP/IP, DNS, TLS, SMB, LDAP)
- Wireless (WPA2/WPA3, evil twin, rogue AP detection)
- Network segmentation and lateral movement paths
- IDS/IPS evasion and detection engineering at the network layer

## Prerequisites

- Lab VLAN or isolated network segment
- Wireshark/tshark, Scapy, Nmap, Bettercap
- Understanding of OSI model and enterprise zoning (DMZ, OT/IT)

## Topic index

| Folder | Focus |
|--------|-------|
| [Wireless/](Wireless/README.md) | WiFi assessments, handshake capture |
| [Protocol-Attacks/](Protocol-Attacks/README.md) | SMB, LDAP, NTLM relay surface |
| [Segmentation/](Segmentation/README.md) | VLAN, firewall rule validation |
| [DNS-Security/](DNS-Security/README.md) | Tunneling, spoofing, DNSSEC |
| [TLS-Inspection/](TLS-Inspection/README.md) | MITM, downgrade, cert validation |

## Core documents

[Methodology.md](Methodology.md) · [Cheatsheet.md](Cheatsheet.md) · [Tools.md](Tools.md) · [References.md](References.md) · [Labs.md](Labs.md) · [Practice.md](Practice.md)

## Quick example — ARP recon on lab LAN

```bash
sudo arp-scan --localnet
sudo bettercap -iface eth0 -eval "net.recon on; net.show"
```

Unexpected cross-subnet hosts may indicate flat network misconfiguration.

## References

- NIST SP 800-41 — Guidelines on Firewalls and Firewall Policy
- MITRE ATT&CK — Network techniques — https://attack.mitre.org/
