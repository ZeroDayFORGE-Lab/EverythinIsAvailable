# iOS Security

iOS-specific testing: IPA analysis, Keychain, ATS, URL schemes, and runtime protections.

## Key attack surfaces

- Keychain accessibility classes (`kSecAttrAccessibleAlways`)
- Universal Links / custom URL scheme hijacking
- Jailbreak and debugger detection bypass
- Sensitive data in NSUserDefaults

## Example — Objection exploration

```bash
objection -g com.example.app explore
ios plist cat UserDefaults.plist
ios nsurlcredentialstorage dump
```

## References

- MASTG iOS chapters — https://mas.owasp.org/MASTG/0x06a-Platform-Overview/
