# Wireless Security

WiFi protocol assessment: encryption, authentication, rogue AP detection, and client attacks.

## Test cases

- WPA2-PSK passphrase strength (authorized lab AP)
- WPA3 transition mode downgrade
- Evil twin / captive portal (authorized simulation)
- 802.1X misconfiguration (anonymous inner identity)

## Example — handshake capture

```bash
sudo airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w capture wlan0mon
# Deauth only on networks you own — legal requirement
```

## References

- WPA3 specification — Wi-Fi Alliance
- MASTG does not cover WiFi — see CWSP / OSWP curricula
