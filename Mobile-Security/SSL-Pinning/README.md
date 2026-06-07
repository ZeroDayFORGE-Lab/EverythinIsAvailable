# SSL Pinning Bypass

Certificate pinning prevents MITM even when users install a custom CA. Testers bypass pinning only on authorized apps to enable Burp inspection.

## Detection

- App fails to connect through Burp with standard CA installed
- Network Security Config contains `<pin-set>` (Android)
- `NSURLSessionDelegate` implements `didReceiveChallenge` (iOS)

## Frida bypass (Android — illustrative)

```javascript
Java.perform(function () {
  var TrustManager = Java.registerClass({
    name: 'com.sensepost.test.TrustManager',
  // ... use community ssl-kill-switch2 or objection `android sslpinning disable`
  });
});
```

Practical approach:

```bash
objection -g com.app.pkg explore
android sslpinning disable
```

## References

- MASTG — Testing Network Communication — https://mas.owasp.org/MASTG/0x05g-Testing-Network-Communication/
