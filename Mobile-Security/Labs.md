# Mobile Security — Labs

## OWASP crackmes

Progressive Android/iOS reversing challenges:

- https://github.com/OWASP/owasp-mstg/tree/master/Crackmes

## Vulnerable apps

| App | Platform | Focus |
|-----|----------|-------|
| DIVA | Android | Common mobile vulns |
| InsecureBankv2 | Android | Banking flaws |
| iGoat-Swift | iOS | OWASP iOS issues |
| Damn Vulnerable Bank | Android | API + mobile combo |

## Hosted labs

- PortSwigger — Android labs (WebView, SSL) — https://portswigger.net/web-security
- HackTheBox — Mobile modules (subscription)

## Local lab setup

```bash
# Android emulator + Burp
emulator -avd Pixel_6_API_34 -writable-system
adb root && adb remount
# Install Burp CA, target APK, Frida server on device
```

## Exercise goals

1. Bypass SSL pinning on a crackme
2. Extract hardcoded secret via static analysis
3. Exploit exported activity without permission
4. Dump sensitive data from local storage
5. Map 5 findings to MASVS controls

## References

- OWASP MASTG crackmes — https://mas.owasp.org/MASTG/
