# OWASP MASTG Mapping

Use the Mobile Application Security Testing Guide as the canonical test case catalog.

## How to use

1. Select MASVS level (L1/L2/R) per app risk tier
2. Walk MASTG chapters in order: data storage → crypto → auth → network → platform → code
3. Record pass/fail per test ID in report appendix

## High-value test IDs (examples)

| ID area | Test |
|---------|------|
| MASTG-TEST-0001 | App validates server certificate |
| MASTG-TEST-0011 | Sensitive data not in logs |
| MASTG-TEST-0023 | Root detection effectiveness |
| MASTG-TEST-0063 | Exported components secured |

Full list: https://mas.owasp.org/MASTG/tests/

## References

- MASTG — https://mas.owasp.org/MASTG/
- MASVS — https://mas.owasp.org/MASVS/
