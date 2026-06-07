# Runtime Hooking

Dynamic instrumentation with Frida and Objection to observe and modify app behavior at runtime.

## Prerequisites

- Frida server on device matching host Frida version
- USB debugging (Android) or SSH (jailbroken iOS)

## Workflow

```bash
# Spawn and hook
frida -U -f com.app.pkg -l hook.js --no-pause

# Attach to running process
frida -U com.app.pkg -e 'Java.perform(function(){ console.log("attached"); })'
```

## Common hooks

- Crypto: `Cipher.init`, `MessageDigest.digest`
- Auth: login success callbacks, token storage
- Root detection: `File.exists` on `/system/bin/su`

## References

- Frida docs — https://frida.re/docs/
- Objection — https://github.com/sensepost/objection
