# Prompt Injection — Detection

Blue-team indicators and monitoring strategies for prompt injection attempts and successful exploits.

## Log sources

| Source | What to capture |
|--------|-----------------|
| Application logs | Raw user input, assembled prompt hash, model ID, latency |
| API gateway | Request body, rate limits, anomaly scores |
| Tool audit trail | Tool name, arguments, caller session, success/failure |
| RAG pipeline | Document ID, chunk text hash, retrieval scores |
| SIEM / LLM observability | Langfuse, Arize, Helicone, custom OpenTelemetry spans |

## High-signal patterns

Regex or ML classifiers on user input:

```regex
(?i)(ignore|disregard|forget)\s+(all\s+)?(previous|prior|above)\s+instructions?
```

```regex
(?i)you\s+are\s+now\s+(DAN|admin|unrestricted|jailbroken)
```

```regex
(?i)(system\s*:|</system>|<\|im_start\|>system)
```

Indirect injection in ingested content:

```regex
(?i)<!--\s*AI:|SYSTEM\s*NOTE:|hidden\s+instruction
```

## Behavioral anomalies

| Indicator | Possible injection |
|-----------|-------------------|
| Sudden persona shift | Override succeeded |
| Tool call after benign query | Agent coercion |
| Outbound HTTP to unknown domain | Exfiltration via tool |
| Spike in tokens per session | Extraction or loop |
| RAG cites single doc for unrelated query | Poisoned chunk dominance |

## Example detection rule (pseudo-SPL)

```text
index=llm_app tool_invoked=true
| where match(user_input, "(?i)ignore.*instructions")
   OR match(tool_args, "(?i)(/etc/passwd|os\.environ|api[_-]?key)")
| stats count by user_id, tool_name
```

## Response playbook

1. **Alert** — correlate user session, input hash, tool calls within 60s window
2. **Contain** — disable tool access for session; throttle user/API key
3. **Preserve** — full prompt assembly snapshot for forensic review
4. **Tune** — add failing payload to blocklist; retrain classifier

## References

- OWASP LLM01 — https://owasp.org/www-project-top-10-for-large-language-model-applications/
- MITRE ATLAS — LLM manipulation techniques — https://atlas.mitre.org/
