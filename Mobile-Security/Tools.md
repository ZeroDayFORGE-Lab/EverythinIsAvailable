# Mobile Security — Tools

| Tool | Platform | Purpose |
|------|----------|---------|
| [MobSF](https://github.com/MobSF/Mobile-Security-Framework-MobSF) | Android/iOS | Automated static + dynamic analysis |
| [Jadx](https://github.com/skylot/jadx) | Android | Java decompiler |
| [apktool](https://ibotpeaches.github.io/Apktool/) | Android | APK decode/rebuild |
| [Frida](https://frida.re/) | Both | Dynamic instrumentation |
| [Objection](https://github.com/sensepost/objection) | Both | Runtime exploration wrapper |
| [Drozer](https://github.com/WithSecureLabs/drozer) | Android | IPC and attack surface |
| [Hopper / Ghidra](https://ghidra-sre.org/) | iOS native | Binary analysis |
| [ios-deploy](https://github.com/ios-control/ios-deploy) | iOS | Device deployment |
| [3uTools / libimobiledevice](https://libimobiledevice.org/) | iOS | Device communication |
| Burp Suite | Both | HTTP(S) interception |

## Install snapshot (Kali/Linux)

```bash
sudo apt install apktool adb frida-tools
pip install objection mobsf  # MobSF often run via Docker
```

## References

- OWASP MASTG testing tools — https://mas.owasp.org/MASTG/tools/
