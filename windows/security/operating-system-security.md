---
source: https://learn.microsoft.com/windows/security/operating-system-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zwd1esFP7LamtZEaKFsTPVRpuXw="
last_modified: Fri, 04 Dec 2026 03:55:32 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/
sha256: 959e699c34d0223a8e8ab8e1c55ab3cbffe165dfa801afec6284da84895e698a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Operating System security

## Operating System security at a glance

Once a device starts, attackers target the operating system to run malicious code, exploit vulnerabilities, steal data, or gain more access than they should. Windows 11 includes protections that help keep the system, its data, and its connections secure while it runs.

These protections cover six areas: network security, data protection, device management, system integrity, driver security, and built-in threat protection.

## System integrity

Keeps Windows in a trusted state with secure defaults, cryptography, auditing, and health checks.

- [Windows baseline protection](system-security/windows-baseline-protection)
- [Cryptography](system-security/cryptography-certificate-mgmt)
- [Post-quantum cryptography](system-security/cryptography-certificate-mgmt#post-quantum-cryptography-at-a-glance)
- [Certificates](system-security/cryptography-certificate-mgmt#certificates-at-a-glance)
- [Security policy settings and auditing](system-security/security-policy-settings-and-auditing)
- [Sysmon functionality](sysmon/overview)
- [Device health attestation](system-security/protect-high-value-assets-by-controlling-the-health-of-windows-10-based-devices)
- [Windows Event Forwarding](device-management/use-windows-event-forwarding-to-assist-in-intrusion-detection)

## Driver security

Protects Windows from untrusted or vulnerable drivers.

- [Kernel-mode code signing and integrity](driver-security/kernel-mode-code-signing-and-integrity)
- [Malicious and vulnerable driver blocklists](driver-security/malicious-and-vulnerable-driver-blocklists)
- [Windows endpoint security platform](driver-security/windows-endpoint-security-platform)
- [Windows protected print](driver-security/windows-protected-print)

## Built-in threat protection

Detects, blocks, and helps remediate malware, exploits, and other threats.

- [Microsoft Defender Antivirus](virus-and-threat-protection/microsoft-defender-antivirus)
- [Microsoft Defender SmartScreen](virus-and-threat-protection/microsoft-defender-smartscreen/)
- [Attack surface reduction rules](virus-and-threat-protection/attack-surface-reduction-rules)
- [Tamper protection](virus-and-threat-protection/tamper-protection)
- [Exploit protection](virus-and-threat-protection/exploit-protection)
- [Controlled folder access](virus-and-threat-protection/controlled-folder-access)
- [Block untrusted fonts](device-management/block-untrusted-fonts-in-enterprise)
- [Network protection](/en-us/defender-endpoint/network-protection)

## Network security

Protects connections and communications across trusted and untrusted networks.

- [Transport Layer Security (TLS)](network-security/transport-layer-security)
- [Extensible Authentication Protocol (EAP)](/en-us/windows-server/networking/technologies/extensible-authentication-protocol/network-access)
- [Domain Name System (DNS) security](network-security/dns-security)
- [Zero Trust DNS](network-security/zero-trust-dns/)
- [Bluetooth protection](network-security/bluetooth-protection)
- [Wi-Fi protection](network-security/wi-fi-protection)
- [5G and eSIM](network-security/5g-and-esim)
- [Windows Firewall](network-security/windows-firewall/)
- [Hyper-V firewall](network-security/windows-firewall/hyper-v-firewall)
- [Virtual private network (VPN)](network-security/vpn/vpn-guide)
- [Always on VPN](/en-us/windows-server/remote/remote-access/vpn/always-on-vpn/)
- [Server Message Block (SMB) file services](network-security/smb-file-services)
- [Server Message Block Direct (SMB Direct)](/en-us/windows-server/storage/file-server/smb-direct)

## Data protection

Protects data at rest and in transit.

- [BitLocker device encryption](data-protection/bitlocker/)
- [BitLocker To Go](data-protection/bitlocker/#bitlocker-to-go)
- [Encrypted hard drives](data-protection/encrypted-hard-drive)
- [Email protection](data-protection/email-protection)

## Device management

Helps organizations configure, secure, monitor, and remotely manage Windows devices.

- [Declared configuration](/en-us/windows/client-management/declared-configuration)
- [Config Refresh](device-management/config-refresh)
- [Remote lock](device-management/remote-lock-for-windows)
- [Remote wipe](device-management/remote-wipe)
- [Kiosk mode](device-management/kiosk-mode)
