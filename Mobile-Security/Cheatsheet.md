# Mobile Security — Cheatsheet

## Android

```bash
# Decompile
apktool d app.apk -o out/
jadx -d jadx-out app.apk

# List components
aapt dump badging app.apk

# Install + logcat
adb install app.apk
adb logcat | rg -i "password|token|exception"

# Pull app data (root)
adb shell "su -c cp -r /data/data/com.app.pkg /sdcard/"
adb pull /sdcard/com.app.pkg
```

## iOS

```bash
# List installed apps (jailbroken)
frida-ps -Uai

# Objection
objection -g com.app.bundle explore

# Keychain dump (in objection)
ios keychain dump
```

## Frida

```bash
# SSL pinning bypass (generic)
frida -U -f com.app.pkg -l ssl-bypass.js --no-pause

# Hook method
frida -U com.app.pkg -e 'Java.perform(function(){...})'
```

## Burp mobile proxy

- Android emulator: `adb shell settings put global http_proxy 10.0.2.2:8080`
- Install Burp CA as user certificate (Android 7+ requires network security config bypass)

## MASVS quick map

| Risk | MASVS area |
|------|------------|
| Cleartext traffic | MASVS-NETWORK |
| Weak local storage | MASVS-STORAGE |
| Exported components | MASVS-PLATFORM |
| Missing pinning | MASVS-NETWORK-2 |
