# EverythinIsAvailable

[![Stars](https://img.shields.io/github/stars/EverythinIsAvailable/EverythinIsAvailable)](https://github.com/EverythinIsAvailable/EverythinIsAvailable/stargazers)
[![Forks](https://img.shields.io/github/forks/EverythinIsAvailable/EverythinIsAvailable)](https://github.com/EverythinIsAvailable/EverythinIsAvailable/network/members)
[![Contributors](https://img.shields.io/github/contributors/EverythinIsAvailable/EverythinIsAvailable)](https://github.com/EverythinIsAvailable/EverythinIsAvailable/graphs/contributors)
[![License](https://img.shields.io/github/license/EverythinIsAvailable/EverythinIsAvailable)](LICENSE)
[![Docs](https://github.com/EverythinIsAvailable/EverythinIsAvailable/actions/workflows/docs-build.yml/badge.svg)](https://github.com/EverythinIsAvailable/EverythinIsAvailable/actions/workflows/docs-build.yml)

Production-grade, community-driven security knowledge base for AI security, application security, cloud, offensive/defensive operations, and modern security research.

Inspired by PayloadsAllTheThings, HackTricks, OWASP, PortSwigger Academy, and MITRE ATT&CK.

## Domains

| Category | Focus |
|----------|-------|
| [AI-Security](AI-Security/) | Prompt injection, agents, MCP, AI red/blue team |
| [Web-Security](Web-Security/) | XSS, SSRF, SQLi, OAuth, business logic, and more |
| [API-Security](API-Security/) | OWASP API Top 10, REST, GraphQL, gRPC |
| [Cloud-Security](Cloud-Security/) | AWS, Azure, GCP, Kubernetes, containers, IaC |
| [Active-Directory](Active-Directory/) | Kerberos, NTLM, delegation, persistence |
| [Bug-Bounty](Bug-Bounty/) | Recon, automation, reporting, playbooks |
| [OSINT](OSINT/) | Username, email, domain, social, metadata |
| [Development-Security](Development-Security/) | Secure coding by language and auth patterns |
| [Malware-Analysis](Malware-Analysis/) | Triage, sandbox, static/dynamic analysis |
| [Reverse-Engineering](Reverse-Engineering/) | Binaries, firmware, decompilation |
| [Digital-Forensics](Digital-Forensics/) | Evidence, timelines, artifacts |
| [Threat-Hunting](Threat-Hunting/) | Hypothesis-driven proactive detection |
| [Detection-Engineering](Detection-Engineering/) | Rules, tuning, MITRE mapping |
| [Incident-Response](Incident-Response/) | IR playbooks and procedures |
| [Mobile-Security](Mobile-Security/) | Android/iOS MASTG, Frida, pinning |
| [Network-Security](Network-Security/) | Protocol attacks, wireless, segmentation |
| [DevSecOps](DevSecOps/) | SAST/DAST/SCA, CI/CD hardening, supply chain |
| [Exploit-Development](Exploit-Development/) | Memory corruption, fuzzing, ROP |

## Documentation

- **[INSTRUCTIONS.md](INSTRUCTIONS.md)** — Repository blueprint (architecture, tree, CI, scaling)
- **[CONTRIBUTING.md](CONTRIBUTING.md)** — How to contribute
- **[AGENTS.md](AGENTS.md)** — AI agent instructions
- **Site:** `mkdocs serve` locally; config in [mkdocs.yml](mkdocs.yml)

## Quick start

```bash
pip install mkdocs mkdocs-material mkdocs-awesome-pages-plugin mkdocs-git-revision-date-localized-plugin
mkdocs serve
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [INSTRUCTIONS.md](INSTRUCTIONS.md) before opening a PR. Use templates in `templates/` for new pages.
