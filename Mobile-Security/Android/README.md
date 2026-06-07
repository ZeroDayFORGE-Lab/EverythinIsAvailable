# Android Security

Android-specific testing: APK structure, manifest abuse, intents, WebViews, and native libraries.

## Key attack surfaces

- Exported activities, services, broadcast receivers, content providers
- `adb backup`, `allowBackup`, world-readable files
- WebView JavaScript bridges (`addJavascriptInterface`)
- Insecure `PendingIntent` flags

## Example — drozer component scan

```bash
drozer console connect
run app.package.attacksurface com.example.app
```

## References

- MASTG Android chapters — https://mas.owasp.org/MASTG/0x05a-Platform-Overview/
