---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/bluetooth-protection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vskofLr7osa5a5N9sCfDGYPTXvs="
last_modified: Fri, 04 Dec 2026 15:33:35 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/bluetooth-protection
sha256: 93dd39dfe4209c0832bc231b0d0b505a322b722c8e4a38c4d7480f3af8ab030f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Bluetooth protection

## Bluetooth protection at a glance

The number of Bluetooth devices connected to Windows 11 continues to increase. Windows users connect their Bluetooth headsets, mice, keyboards, and other accessories and improve their day-to-day PC experience by enjoying streaming, productivity, and gaming. Windows supports all standard Bluetooth pairing protocols, including classic and LE Secure connections, secure simple pairing, and classic and LE legacy pairing. Windows also implements host-based LE privacy. Windows updates help users stay current with OS and driver security features in accordance with the Bluetooth Special Interest Group (SIG) and Standard Vulnerability Reports, as well as issues beyond those required by the Bluetooth core industry standards. Microsoft strongly recommends keeping Bluetooth accessories' firmware and software up to date.

IT-managed environments have a number of policy settings available via configuration service providers, group policy, and PowerShell. You can manage these settings through device management solutions like Microsoft Intune^[\[3\]](../../overview#references)^. You can configure Windows to use Bluetooth technology while supporting the security needs of your organization. For example, you can allow input and audio while blocking file transfer, force encryption standards, limit Windows discoverability, or even disable Bluetooth entirely for the most sensitive environments.

- [Policy CSP - Bluetooth](/en-us/windows/client-management/mdm/policy-csp-bluetooth)
