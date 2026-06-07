# Protocol Attacks

Network protocol abuse beyond HTTP: SMB, LDAP, Kerberos, RDP, and broadcast name resolution.

## High-impact misconfigs

| Protocol | Issue | Tool |
|----------|-------|------|
| SMB | Signing disabled | `nmap --script smb-security-mode` |
| LLMNR/NBT-NS | Poisoning | Responder |
| LDAP | Unsigned binds | LdapRelayScan |
| Kerberos | AS-REP roastable users | GetNPUsers.py |

## Example — Responder (lab only)

```bash
sudo responder -I eth0 -wd
```

Pair with relay tools only where explicitly authorized.

## References

- [Active-Directory/NTLM](../Active-Directory/NTLM/README.md)
