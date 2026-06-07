# Agent Instructions — EverythinIsAvailable

Instructions for AI agents (Cursor, Codex, Claude, etc.) working in this repository.

## Before you start

1. Read [INSTRUCTIONS.md](INSTRUCTIONS.md) — the canonical blueprint for architecture, docs, CI, and scaling.
2. Read [CONTRIBUTING.md](CONTRIBUTING.md) — PR workflow and content quality bar.
3. For architecture or cross-module questions, consult graphify (below).

## graphify

This project has a graphify knowledge graph at `graphify-out/`.

- Before answering architecture or codebase questions, read `graphify-out/GRAPH_REPORT.md` for god nodes and community structure
- If `graphify-out/wiki/index.md` exists, navigate it instead of reading raw files
- For cross-module "how does X relate to Y" questions, prefer `graphify query "<question>"`, `graphify path "<A>" "<B>"`, or `graphify explain "<concept>"` over grep
- After modifying code files in this session, run `graphify update .` to keep the graph current (AST-only, no API cost)

## What this repository is

A **community-driven security knowledge base** — not an application codebase. Primary artifacts are Markdown documentation organized by security domain.

Inspired by: PayloadsAllTheThings, HackTricks, OWASP, PortSwigger, MITRE ATT&CK.

## Where to put new content

| If the topic is about… | Put it in… |
|------------------------|------------|
| LLM, agents, MCP, AI red/blue team | `AI-Security/{Topic}/` |
| Web vulns (XSS, SSRF, etc.) | `Web-Security/{Topic}/` |
| APIs (REST, GraphQL, OWASP API) | `API-Security/` |
| AWS/Azure/GCP/K8s/containers | `Cloud-Security/` |
| AD attacks and defense | `Active-Directory/` |
| Bug bounty hunting | `Bug-Bounty/` |
| OSINT techniques | `OSINT/` |
| Secure coding by language | `Development-Security/` |
| Malware, RE, forensics, IR, hunting, detection | respective top-level folder |
| Mobile (Android/iOS) | `Mobile-Security/` |
| Network / wireless / segmentation | `Network-Security/` |
| CI/CD, SAST, supply chain | `DevSecOps/` |
| Binary exploitation, fuzzing | `Exploit-Development/` |

## Required files

### Every top-level category must have

`README.md`, `Methodology.md`, `Cheatsheet.md`, `Tools.md`, `References.md`, `Labs.md`, `Practice.md`

### Every `Web-Security/{Topic}/` must have

`Methodology.md`, `Payloads.md`, `Bypasses.md`, `Detection.md`, `Prevention.md`, `Labs.md`, `Writeups.md`

### New standalone pages

Copy from `templates/` — do not invent new section layouts.

## Content rules

- **No placeholder pages.** Every file needs a summary, prerequisites, at least one concrete example, and references.
- **Authorized use only.** Offensive content must note legal/authorized testing requirements.
- **Relative links** inside the repo; verify with link CI.
- **Update `mkdocs.yml`** when adding pages that should appear in site navigation.
- **Match naming:** `Pascal-Case-With-Hyphens` folders, `Pascal-Case.md` files.

## Automation you must respect

PRs are gated by:

- Markdown lint (`.github/workflows/markdown-lint.yml`)
- Link validation (`.github/workflows/link-validation.yml`)
- Spell check (`.github/workflows/spellcheck.yml`)
- Docs build `mkdocs build --strict` (`.github/workflows/docs-build.yml`)

Before finishing work, run:

```bash
mkdocs build --strict
```

## What not to do

- Do not create empty stub directories for roadmap categories (`Mobile-Security`, etc.) until real content exists.
- Do not duplicate entire OWASP/PortSwigger pages — link and add original value.
- Do not commit secrets, live credentials, or unverified exploit code.
- Do not restructure top-level folders without updating `INSTRUCTIONS.md` and `mkdocs.yml`.

### AI-Security topics with full lifecycle (like Web-Security)

`AI-Security/Prompt-Injection/` ships: `Methodology.md`, `Payloads.md`, `Bypasses.md`, `Detection.md`, `Prevention.md`, `Labs.md`, `References.md` — use as template for other AI topics.

## Scaling awareness

Future depth (see `INSTRUCTIONS.md` §7): `assets/`, AI agents, MCP servers, autonomous security tooling, additional AI topic lifecycles.

When implementing these, follow the same seven-file category pattern and update the blueprint.
