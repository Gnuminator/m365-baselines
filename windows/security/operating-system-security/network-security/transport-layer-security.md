---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/transport-layer-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9iNAGagx1IN8/X+PF1fLSjFkZyE="
last_modified: Sat, 05 Dec 2026 16:59:27 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/transport-layer-security
sha256: 292d252927313d65d4438048b18b49a74b111a10504a3bc2007abdb7642312b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Transport Layer Security (TLS)

## Transport Layer Security (TLS) at a glance

Transport Layer Security (TLS) is a security protocol that encrypts data in transit. It helps provide a secure communication channel between two endpoints. Windows enables the latest protocol versions and strong cipher suites by default. It offers a full suite of extensions, such as client authentication for enhanced server security and session resumption for improved application performance. TLS 1.3 is the latest version of the protocol and is enabled by default in Windows. This version eliminates obsolete cryptographic algorithms, enhances security over older versions, and aims to encrypt as much of the TLS handshake as possible. The handshake is more performant with one less round trip per connection on average. It supports only strong cipher suites that provide Perfect Forward Secrecy and less operational risk. Using TLS 1.3 provides more privacy and lower latencies for encrypted online connections. If the client or server application on either side of the connection doesn't support TLS 1.3, the connection falls back to TLS 1.2. Windows uses the latest Datagram Transport Layer Security (DTLS) 1.2 for UDP communications.

### Learn more

- [TLS/SSL overview (Schannel SSP)](/en-us/windows-server/security/tls/tls-ssl-schannel-ssp-overview)
- [TLS 1.0 and TLS 1.1 soon to be disabled in Windows](https://techcommunity.microsoft.com/blog/windows-itpro-blog/tls-1-0-and-tls-1-1-soon-to-be-disabled-in-windows/3887947)
- [Protocols in TLS/SSL (Schannel SSP)](/en-us/windows/win32/secauthn/protocols-in-tls-ssl--schannel-ssp-)
- [TLS 1.0 and TLS 1.1 deprecation in Windows](/en-us/windows/win32/secauthn/tls-10-11-deprecation-in-windows)
- [TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps](/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later)
