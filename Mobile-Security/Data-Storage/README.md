# Mobile Data Storage

Assess local data protection: SQLite, SharedPreferences, files, Keychain, and backup exposure.

## Android checks

```bash
adb shell run-as com.app.pkg ls -la
adb shell run-as com.app.pkg cat shared_prefs/*.xml
```

Look for: plaintext tokens, PII, `MODE_WORLD_READABLE`.

## iOS checks

```bash
# objection
ios keychain dump
ios fs ls /var/mobile/Containers/Data/Application/<UUID>/Documents/
```

## Backup risk

- Android: `android:allowBackup="true"` enables `adb backup` extraction
- iOS: sensitive data in unencrypted iTunes/Finder backups

## References

- MASTG Data Storage — https://mas.owasp.org/MASTG/0x05d-Testing-Data-Storage/
