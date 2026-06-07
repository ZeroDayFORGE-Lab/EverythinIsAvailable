# Mobile Security — Methodology

PTES-aligned workflow for iOS and Android security assessments.

## Phase 1 — Scoping

- Obtain APK/IPA or TestFlight/Play internal build
- Document platforms, versions, backend API scope
- Confirm jailbreak/root policy and test account provisioning

## Phase 2 — Static analysis

1. Decompile (Jadx, apktool, Ghidra for native libs)
2. Review manifest / Info.plist: permissions, exported components, ATS/App Transport Security
3. Grep for secrets: API keys, passwords, `http://` endpoints
4. Map attack surface: deep links, URL schemes, IPC, WebViews

```bash
# Android secret grep example
rg -i "(api[_-]?key|password|secret|token)" decompiled/
```

## Phase 3 — Dynamic analysis

1. Install on instrumented device; configure Burp proxy
2. Bypass SSL pinning if needed ([SSL-Pinning/](SSL-Pinning/README.md))
3. Hook crypto, auth, root detection with Frida ([Runtime-Hooking/](Runtime-Hooking/README.md))
4. Exercise all flows: login, payment, file upload, sharing

## Phase 4 — API testing

- Intercept mobile API calls; replay with Burp
- Test BOLA/IDOR on mobile-specific object IDs
- Validate token storage, refresh, and logout behavior

## Phase 5 — Data at rest

- Pull app sandbox; inspect SQLite, plist, XML prefs
- Check backup exposure (`android:allowBackup`, iTunes backup)

## Phase 6 — Reporting

Map findings to MASVS control IDs; provide CVSS and clear reproduction on device model/OS version.

## References

- OWASP MASTG — https://mas.owasp.org/MASTG/
- OWASP Mobile App Security Testing Guide — https://mas.owasp.org/
