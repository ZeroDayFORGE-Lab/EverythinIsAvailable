# Mobile Security

Reference for iOS and Android application security testing aligned with OWASP MASTG and MASVS.

> **Authorized use only.** Test only apps you own or have explicit permission to assess.

## Scope

- Static analysis (APK/IPA, manifest, permissions, hardcoded secrets)
- Dynamic analysis (Frida, Objection, runtime hooking)
- Network security (TLS, pinning, API testing)
- Local data storage and IPC abuse
- Platform-specific controls (Keychain, Keystore, biometrics)

## Prerequisites

- Rooted/jailbroken test device or emulator (for dynamic analysis)
- MobSF, Jadx, apktool (Android); Frida, Objection (both platforms)
- Burp Suite with mobile proxy configuration

## Topic index

| Folder | Focus |
|--------|-------|
| [Android/](Android/README.md) | APK analysis, intents, components |
| [iOS/](iOS/README.md) | IPA analysis, Keychain, ATS |
| [MASTG/](MASTG/README.md) | OWASP testing guide mapping |
| [SSL-Pinning/](SSL-Pinning/README.md) | Certificate pinning bypass |
| [Runtime-Hooking/](Runtime-Hooking/README.md) | Frida/Objection workflows |
| [Data-Storage/](Data-Storage/README.md) | SQLite, SharedPreferences, files |

## Core documents

- [Methodology.md](Methodology.md) — End-to-end mobile pentest workflow
- [Cheatsheet.md](Cheatsheet.md) — Quick commands
- [Tools.md](Tools.md) — Tool inventory
- [References.md](References.md) — OWASP, MASVS links
- [Labs.md](Labs.md) — Practice apps
- [Practice.md](Practice.md) — Self-assessment exercises

## Quick example — Android exported activity

```bash
apktool d app.apk -o out/
grep -r "android:exported=\"true\"" out/AndroidManifest.xml
```

Exported components without permission checks are common IDOR and intent-injection vectors.

## References

- OWASP MASTG — https://mas.owasp.org/MASTG/
- OWASP MASVS — https://mas.owasp.org/MASVS/
