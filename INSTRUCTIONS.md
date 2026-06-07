# EverythinIsAvailable — Repository Blueprint

Production-grade security knowledge base inspired by PayloadsAllTheThings, HackTricks, PortSwigger Academy, Awesome Lists, and modern AI security research repositories.

**Audience:** maintainers, contributors, documentation architects, and AI agents extending this repository.

---

## 1. Repository Architecture

### Design principles

| Principle | Implementation |
|-----------|----------------|
| Category-first | Top-level folders map to security domains, not tools |
| Predictable depth | Max 3 levels: `{Category}/{Topic}/{Artifact}.md` |
| Doc parity | Every category ships the same seven core files |
| Vuln parity | Every Web-Security topic ships seven attack-lifecycle files |
| Template-driven | New pages start from `templates/` — never ad-hoc structure |
| CI-gated | Markdown lint, link check, spell check, docs build on every PR |
| Community-ready | Issue/PR templates, CODE_OF_CONDUCT, SECURITY policy |

### Root layout

```
EverythinIsAvailable/
├── .github/                 # Automation, issue/PR templates, workflows
├── .cursor/rules/           # AI agent conventions (Cursor)
├── AI-Security/             # LLM, agents, MCP, AI red/blue team
├── API-Security/            # OWASP API Top 10 + protocol surfaces
├── Active-Directory/        # AD offensive & defensive
├── Bug-Bounty/              # Hunting methodology & automation
├── Cloud-Security/          # AWS, Azure, GCP, K8s, containers, IaC
├── Detection-Engineering/   # Sigma, SPL, detection rules
├── Development-Security/    # Secure coding by language & auth patterns
├── Digital-Forensics/       # Host, network, cloud forensics
├── Incident-Response/       # IR playbooks & procedures
├── Malware-Analysis/        # Static, dynamic, sandbox workflows
├── OSINT/                   # Passive recon & intelligence gathering
├── Reverse-Engineering/     # Binary, firmware, mobile RE
├── Threat-Hunting/          # Hypothesis-driven hunting
├── Web-Security/            # OWASP-class web vuln reference
├── Mobile-Security/         # iOS/Android MASTG, IPC, pinning, runtime
├── Network-Security/        # Protocol attacks, wireless, segmentation
├── DevSecOps/               # CI/CD security, SAST/DAST/SCA pipelines
├── Exploit-Development/     # Memory corruption, fuzzing, shellcode
├── assets/                  # Images, diagrams, logos (planned)
├── css/                     # MkDocs Material theme overrides
├── pages/                   # Static site pages (index, about)
├── templates/               # Page scaffolds for contributors
├── AGENTS.md                # AI agent quick-reference
├── CONTRIBUTING.md          # Human contributor guide
├── INSTRUCTIONS.md          # This blueprint
├── mkdocs.yml               # Documentation site config
├── CODE_OF_CONDUCT.md
├── SECURITY.md
└── README.md
```

### Roadmap categories (remaining)

| Category | Purpose |
|----------|---------|
| `assets/` | Centralized media; reference as `../assets/...` from docs |

---

## 2. Complete Folder Tree

```
EverythinIsAvailable/
├── AI-Security/
│   ├── Prompt-Injection/
│   ├── Jailbreaks/
│   ├── System-Prompt-Leaks/
│   ├── RAG-Attacks/
│   ├── Agent-Attacks/
│   ├── MCP-Security/
│   ├── Tool-Poisoning/
│   ├── Data-Poisoning/
│   ├── Model-Poisoning/
│   ├── Training-Attacks/
│   ├── Supply-Chain/
│   ├── AI-Malware/
│   ├── AI-Phishing/
│   ├── Deepfakes/
│   ├── AI-Detection/
│   ├── LLM-Evaluation/
│   ├── AI-Red-Team/
│   ├── AI-Blue-Team/
│   ├── AI-Governance/
│   ├── AI-Threat-Modeling/
│   ├── AI-Labs/
│   ├── README.md, Methodology.md, Cheatsheet.md, Tools.md
│   ├── References.md, Labs.md, Practice.md
│   └── (each subfolder → README.md minimum)
│
├── Web-Security/
│   ├── XSS/, SQLi/, SSTI/, SSRF/, CSRF/, XXE/, IDOR/
│   ├── Race-Conditions/, OAuth/, JWT/, GraphQL/, WebSockets/
│   ├── CSP/, CORS/, Request-Smuggling/, Deserialization/
│   ├── File-Upload/, Authentication/, Authorization/, Business-Logic/
│   ├── README.md + 7 category files (see §3)
│   └── (each topic → Methodology, Payloads, Bypasses, Detection,
│       Prevention, Labs, Writeups)
│
├── API-Security/
│   ├── OWASP-API-Top-10/
│   ├── REST/, GraphQL/, SOAP/, gRPC/, Webhooks/
│   └── README.md + 7 category files
│
├── Cloud-Security/
│   ├── AWS/, Azure/, GCP/, Kubernetes/, Docker/
│   ├── Terraform/, CI-CD/, Serverless/, IAM/, Container-Escapes/
│   └── README.md + 7 category files
│
├── Active-Directory/
│   ├── Enumeration/, Kerberos/, NTLM/, Delegation/
│   ├── Lateral-Movement/, Persistence/, Privilege-Escalation/
│   ├── Detection/, Defense/
│   └── README.md + 7 category files
│
├── Bug-Bounty/
│   ├── Recon/, Subdomain-Enumeration/, Content-Discovery/
│   ├── JS-Analysis/, Automation/, Reporting/
│   ├── Program-Intelligence/, Hunting-Playbooks/
│   └── README.md + 7 category files
│
├── OSINT/
│   ├── Username/, Email/, Phone/, Domain/, Social-Media/
│   ├── Corporate/, Metadata/, Geolocation/, Image-Intelligence/
│   └── README.md + 7 category files
│
├── Development-Security/
│   ├── Node.js/, Python/, Java/, Go/, PHP/, Rust/, C#/
│   ├── Secure-APIs/, Authentication-Patterns/, OAuth/, JWT/
│   └── README.md + 7 category files
│
├── Malware-Analysis/          # README + 7 category files
├── Reverse-Engineering/       # README + 7 category files
├── Digital-Forensics/         # README + 7 category files
├── Threat-Hunting/            # README + 7 category files
├── Detection-Engineering/     # README + 7 category files
├── Incident-Response/         # README + 7 category files
│
├── Mobile-Security/
│   ├── Android/, iOS/, MASTG/, SSL-Pinning/, Runtime-Hooking/, Data-Storage/
│   └── README.md + 7 category files
│
├── Network-Security/
│   ├── Wireless/, Protocol-Attacks/, Segmentation/, DNS-Security/, TLS-Inspection/
│   └── README.md + 7 category files
│
├── DevSecOps/
│   ├── SAST/, DAST/, SCA/, Secrets-Scanning/, CI-CD-Hardening/, Supply-Chain/
│   └── README.md + 7 category files
│
├── Exploit-Development/
│   ├── Memory-Corruption/, Fuzzing/, ROP/, Shellcode/, Mitigations/
│   └── README.md + 7 category files
│
├── templates/
│   ├── vulnerability-page.md
│   ├── tool-page.md
│   ├── lab-page.md
│   ├── research-page.md
│   ├── writeup-page.md
│   └── CVE-page.md
│
└── .github/
    ├── ISSUE_TEMPLATE/
    │   ├── bug_report.md
    │   └── feature_request.md
    ├── PULL_REQUEST_TEMPLATE.md
    ├── linkcheck.yml
    ├── spellcheck-words.txt
    └── workflows/
        ├── markdown-lint.yml
        ├── link-validation.yml
        ├── docs-build.yml
        ├── spellcheck.yml
        ├── security-scan.yml
        └── release.yml
```

---

## 3. Documentation Design

### Category-level files (required in every top-level domain)

| File | Purpose |
|------|---------|
| `README.md` | Scope, prerequisites, quick links, MITRE/OWASP mapping |
| `Methodology.md` | Step-by-step testing/hunting/analysis workflow |
| `Cheatsheet.md` | One-page commands, payloads, queries |
| `Tools.md` | Curated tool list with install links and use cases |
| `References.md` | Papers, blogs, official docs, CVE advisories |
| `Labs.md` | Hands-on environments (DVWA, PortSwigger, cloud labs) |
| `Practice.md` | Exercises, CTF pointers, self-assessment checklist |

### Web-Security topic files (required per vulnerability folder)

| File | Purpose |
|------|---------|
| `Methodology.md` | How to find and validate the vuln class |
| `Payloads.md` | Working payloads organized by context/engine |
| `Bypasses.md` | WAF, filter, and parser differential bypasses |
| `Detection.md` | SIEM rules, log sources, blue-team indicators |
| `Prevention.md` | Secure design, framework defaults, code patterns |
| `Labs.md` | Practice targets and lab walkthrough pointers |
| `Writeups.md` | Curated public writeups with lessons learned |

### Naming conventions

- **Folders:** `Pascal-Case-With-Hyphens` (e.g., `Prompt-Injection`, `Race-Conditions`)
- **Files:** `Pascal-Case.md` for standard artifacts; lowercase only for config (`mkdocs.yml`)
- **Links:** Relative paths within repo; absolute URLs for external refs
- **Tags:** Use frontmatter `tags:` when MkDocs meta plugin is enabled (future)

### Content rules (no placeholder policy)

1. Do **not** commit stub files with only headings and empty bullets.
2. Every new page must include at least: **summary**, **prerequisites**, **one worked example or command**, and **references**.
3. Payloads must be labeled with context (reflected/stored/DOM, engine, version).
4. Offensive techniques require a **Legal / Authorized Use** note.
5. Prefer linking to PortSwigger, OWASP, MITRE over duplicating canonical text.

### Template usage

| Template | Use when |
|----------|----------|
| `templates/vulnerability-page.md` | New vuln technique write-up |
| `templates/tool-page.md` | New security tool entry |
| `templates/lab-page.md` | New hands-on lab |
| `templates/research-page.md` | Original research or literature review |
| `templates/writeup-page.md` | Bug bounty / pentest writeup |
| `templates/CVE-page.md` | CVE deep-dive or exploit chain |

---

## 4. MkDocs Architecture

**Config:** `mkdocs.yml`  
**Theme:** Material (dark/light toggle, search, tabbed content)  
**Plugins:** `search`, `mkdocs-git-revision-date-localized-plugin`, `mkdocs-awesome-pages-plugin`

### Navigation strategy

- Top nav = domain overview + seven category files per domain
- Sub-topic nav = add to `mkdocs.yml` when folder has ≥3 substantive pages
- Use `mkdocs-awesome-pages-plugin` `.pages` files in large subtrees (future)

### Versioning

- `extra.version` in `mkdocs.yml` tracks doc release
- Git tags (`v1.0.0`) trigger `release.yml` workflow
- mike (Material versioning plugin) — adopt when breaking nav restructures ship

### Search & tags

- Built-in lunr search via `search` plugin
- Future: `meta` plugin for per-page tags and category filters

---

## 5. Automation Design

### GitHub Actions matrix

| Workflow | Trigger | Purpose |
|----------|---------|---------|
| `markdown-lint.yml` | push, PR | super-linter markdown validation |
| `link-validation.yml` | push, PR | Broken internal/external link detection |
| `spellcheck.yml` | push, PR | Typos; custom dictionary in `spellcheck-words.txt` |
| `docs-build.yml` | push, PR | `mkdocs build --strict` gate |
| `security-scan.yml` | push, PR | Dependency/secret scanning |
| `release.yml` | tag `v*` | GitHub release + docs deploy |

### Badges (README.md)

```markdown
![Stars](https://img.shields.io/github/stars/EverythinIsAvailable/EverythinIsAvailable)
![Forks](https://img.shields.io/github/forks/EverythinIsAvailable/EverythinIsAvailable)
![Contributors](https://img.shields.io/github/contributors/EverythinIsAvailable/EverythinIsAvailable)
![License](https://img.shields.io/github/license/EverythinIsAvailable/EverythinIsAvailable)
![Docs](https://github.com/EverythinIsAvailable/EverythinIsAvailable/actions/workflows/docs-build.yml/badge.svg)
```

### PR checklist (enforced by reviewers / future bot)

- [ ] Files land in correct category/topic path
- [ ] Required sibling files not deleted without justification
- [ ] `mkdocs.yml` updated if nav-visible page added
- [ ] No placeholder-only content
- [ ] Links validated locally or CI green
- [ ] Authorized-use disclaimer on offensive content

---

## 6. Major Folder Purposes

| Folder | Purpose |
|--------|---------|
| `AI-Security/` | OWASP LLM Top 10, agent/MCP attacks, AI red/blue team, governance |
| `Web-Security/` | Classic and modern web vulns with full attack/defense lifecycle |
| `API-Security/` | OWASP API Top 10 across REST, GraphQL, SOAP, gRPC, webhooks |
| `Cloud-Security/` | Multi-cloud misconfig, IAM abuse, container escape, IaC security |
| `Active-Directory/` | Kerberos/NTLM attacks, delegation, persistence, AD detection |
| `Bug-Bounty/` | Recon → report pipeline, automation, program intelligence |
| `OSINT/` | Passive intelligence across identities, domains, media, geo |
| `Development-Security/` | Language-specific secure coding and auth implementation |
| `Malware-Analysis/` | Triage, sandbox, static/dynamic analysis workflows |
| `Reverse-Engineering/` | Binaries, firmware, decompilation methodology |
| `Digital-Forensics/` | Evidence acquisition, timeline, artifact analysis |
| `Threat-Hunting/` | Hypothesis-driven proactive threat detection |
| `Detection-Engineering/` | Rule development, tuning, MITRE ATT&CK mapping |
| `Incident-Response/` | PICERL/NIST-aligned response procedures |
| `Mobile-Security/` | OWASP MASTG/MASVS mobile testing |
| `Network-Security/` | Network-layer attacks, wireless, segmentation |
| `DevSecOps/` | Pipeline-integrated application and supply chain security |
| `Exploit-Development/` | Binary exploitation research and mitigations |
| `templates/` | Canonical page scaffolds — copy, don't invent structure |
| `.github/` | Community health and CI/CD automation |

---

## 7. Scaling Roadmap

### Phase 1 — Foundation (current)

- [x] Category skeleton and standard file names
- [x] MkDocs config with domain navigation
- [x] CI workflows (lint, links, spell, docs build, security scan)
- [x] Community templates (issue, PR, page scaffolds)
- [ ] Populate high-traffic topics first: `Web-Security/XSS`, `AI-Security/Prompt-Injection`, `API-Security/OWASP-API-Top-10`

### Phase 2 — Depth & discovery

- [x] `Mobile-Security/`, `Network-Security/`, `Exploit-Development/`, `DevSecOps/`
- [x] `AI-Security/Prompt-Injection/` full topic lifecycle
- Introduce `assets/` for diagrams and cheat-sheet PDFs
- Per-subtree `.pages` files for awesome-pages nav
- MITRE ATT&CK technique IDs in page frontmatter
- Search tags and category landing pages

### Phase 3 — AI-native operations

| Initiative | Description |
|------------|-------------|
| **AI Agents** | Autonomous recon/content-gap agents that open issues for missing topics |
| **MCP Servers** | Model Context Protocol tools exposing repo search, payload lookup, lab launcher |
| **Offensive AI** | Curated agent attack chains in `AI-Security/Agent-Attacks/` |
| **Defensive AI** | LLM guardrails, prompt-injection detection in `AI-Security/AI-Detection/` |
| **Autonomous Security Agents** | Playbooks for agentic SOC workflows |
| **AI Threat Intelligence** | STIX bundles for AI-specific TTPs and IOCs |

### Phase 4 — Community scale

- CODEOWNERS per domain for review routing
- Contributor leaderboard and monthly topic sprints
- Integration with MISP/OpenCTI for threat intel export
- Localized docs (i18n) via MkDocs static translations
- PortSwigger/HackTheBox lab cross-links with difficulty ratings

### Industry alignment

| Source | How we align |
|--------|----------------|
| PayloadsAllTheThings | Payload-first folders with bypass tables |
| HackTricks | Methodology + cheatsheet per topic |
| OWASP | API Top 10, LLM Top 10, ASVS cross-refs |
| PortSwigger | Lab pointers in every `Labs.md` |
| Microsoft / Google security | Cloud and AD detection content |
| MITRE ATT&CK | Technique IDs in Detection and Threat-Hunting sections |

---

## 8. Agent & Contributor Quick Rules

1. Read this file before adding or restructuring content.
2. Match existing naming and file sets — extend, don't reinvent.
3. Copy the appropriate template from `templates/` before writing.
4. Update `mkdocs.yml` when adding nav-visible pages.
5. Run `mkdocs build --strict` locally before opening a PR.
6. After code changes in a session, run `graphify update .` (see `AGENTS.md`).
7. Never commit secrets, live exploit targets, or unverified zero-days.

---

*Blueprint version: 1.0.0 — derived from `promote.txt` repository specification.*
