# Mobile Security — Practice

Self-assessment checklist for mobile security testers.

## Static analysis

- [ ] Decompile APK and locate all exported components
- [ ] Find hardcoded API key in `strings.xml` or Java source
- [ ] Identify insecure `android:usesCleartextTraffic`
- [ ] Review iOS Info.plist for excessive permissions

## Dynamic analysis

- [ ] Intercept HTTPS traffic through Burp on physical device
- [ ] Bypass certificate pinning with Frida
- [ ] Hook `javax.crypto` or CommonCrypto calls
- [ ] Bypass root/jailbreak detection

## Storage & auth

- [ ] Extract tokens from SharedPreferences or Keychain
- [ ] Demonstrate session persists after logout (if vulnerable)
- [ ] Test biometric bypass on test app

## IPC & logic

- [ ] Send malicious intent to exported Android activity
- [ ] Abuse deep link with unexpected parameters
- [ ] Test IDOR on mobile API with two test accounts

## Reporting

- [ ] Write one finding with MASVS mapping and CVSS 3.1 score

## Next steps

Complete [Labs.md](Labs.md) crackmes before assessing production apps.
