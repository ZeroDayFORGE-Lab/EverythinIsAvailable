# Contributing to EverythinIsAvailable

Thank you for helping build a production-grade, community-driven security knowledge base.

**Read first:** [INSTRUCTIONS.md](INSTRUCTIONS.md) (blueprint) and [AGENTS.md](AGENTS.md) (AI agent rules).

---

## How to contribute

1. **Find a gap** — open issues labeled `good first issue` or `help wanted`, or check empty topic folders against [INSTRUCTIONS.md](INSTRUCTIONS.md).
2. **Fork & branch** — `git checkout -b feature/web-security-ssrf-bypasses`
3. **Use templates** — copy from `templates/` for new pages.
4. **Follow file sets** — do not delete required sibling files without discussion.
5. **Validate locally:**

   ```bash
   mkdocs build --strict
   ```

6. **Open a PR** — fill out `.github/PULL_REQUEST_TEMPLATE.md`.

---

## Content standards

### Required in every new page

- One-paragraph **summary** of scope
- **Prerequisites** (tools, access, lab environment)
- At least **one concrete example** (command, payload, query, or code snippet)
- **References** (OWASP, CVE, blog, paper, tool docs)
- **Authorized use** note for offensive techniques

### Prohibited

- Placeholder files (headings only, no substance)
- Unverified zero-days or live attack infrastructure
- Secrets, API keys, or real PII
- Copy-paste of entire external guides without added value

### Web-Security topics

Each topic folder under `Web-Security/` must maintain all seven files listed in [INSTRUCTIONS.md §3](INSTRUCTIONS.md#web-security-topic-files-required-per-vulnerability-folder).

### Category-level domains

Each top-level folder must maintain all seven category files listed in [INSTRUCTIONS.md §3](INSTRUCTIONS.md#category-level-files-required-in-every-top-level-domain).

---

## Pull request checklist

- [ ] Content lands in the correct category/topic path
- [ ] Template structure followed
- [ ] `mkdocs.yml` updated if page is nav-visible
- [ ] Links are relative and valid
- [ ] No secrets or placeholder-only pages
- [ ] CI passes (markdown lint, link check, spell check, docs build)

---

## Issues

| Template | Use for |
|----------|---------|
| Bug report | Broken links, CI failures, factual errors |
| Feature request | New topics, categories, tooling |

---

## Code of conduct

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Be respectful; security research is for authorized, ethical use.

## Security

See [SECURITY.md](SECURITY.md) for responsible disclosure.

---

## Recognition

Contributors are credited via GitHub contributor graph. Significant domain maintainers may be listed as CODEOWNERS (future).
