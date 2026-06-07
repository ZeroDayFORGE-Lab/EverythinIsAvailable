# Network Security — Cheatsheet

## Scanning

```bash
nmap -sS -sV -p- <target>
masscan -p1-65535 10.0.0.0/8 --rate 1000
rustscan -a <target> -- -sV
```

## Packet capture

```bash
sudo tshark -i eth0 -f "tcp port 445" -w smb.pcap
sudo tcpdump -i any host <target> -w out.pcap
```

## DNS

```bash
dig +short TXT suspicious.domain
dnsx -l subdomains.txt -resp
```

## SMB

```bash
nmap --script smb-security-mode,smb2-security-mode -p445 <target>
crackmapexec smb 10.10.10.0/24
```

## Wireless

```bash
sudo airmon-ng start wlan0
sudo airodump-ng wlan0mon --channel 6
```

## Segmentation test

```bash
nc -zv <db-host> 1433   # from user VLAN — should fail if segmented
```
