# Network Security — Labs

## Online / downloadable

| Lab | Focus |
|-----|-------|
| TryHackMe — Network Security modules | Scanning, Wireshark, pivoting |
| HackTheBox — Starting Point / Pro Labs | Network pivot chains |
| PentesterLab | Protocol exercises |

## Local lab topology (recommended)

```
[Attacker] ── VLAN 100
[Workstation] ── VLAN 10
[Server] ── VLAN 20
[Firewall] enforces 10→20 deny except 443
```

Validate with `nmap` and `nc` from workstation to server ports.

## Wireless lab

- USB WiFi adapter supporting monitor mode
- Test AP with WPA2-PSK weak passphrase for cracking practice only

## Exercise goals

1. Map /24 and document all live hosts
2. Capture and analyze SMB negotiation in Wireshark
3. Prove segmentation violation or confirm correct deny
4. Write one Suricata rule for test traffic

## References

- Wireshark sample captures — https://wiki.wireshark.org/SampleCaptures
