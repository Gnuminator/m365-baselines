---
source: https://learn.microsoft.com/entra/global-secure-access/reference-ciphers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Xrh24GarYcdEJP6YyiyMwIti3BA="
last_modified: Sat, 05 Dec 2026 09:50:51 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/reference-ciphers
sha256: 879834f9e7311f868803339650a9beff3488efb671dcae8329f7ead57afee281
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ciphers for Microsoft Entra Private Access - Global Secure Access

Microsoft Entra private network connector supports Transport Layer Security (TLS) 1.2, TLS 1.3, and higher, according to the TLS version the customer chooses to enforce.

## Cipher suites

A cipher suite is a set of cryptographic algorithms used to create a secure connection. TLS 1.2 and TLS 1.3 use the default Windows ciphers.

The following tables list the supported cipher suites for TLS 1.3 and TLS 1.2.

| # TLS 1.3 (suites in server-preferred order) | - | - | - |
| --- | --- | --- | --- |
| TLS\_AES\_256\_GCM\_SHA384 (0x1302) | ECDH secp384r1 (eq. 7680 bits RSA) | FS |  |
| TLS\_AES\_128\_GCM\_SHA256 (0x1301) | ECDH secp256r1 (eq. 3072 bits RSA) | FS |  |

| # TLS 1.2 (suites in server-preferred order) | - | - | - |
| --- | --- | --- | --- |
| TLS\_ECDHE\_RSA\_WITH\_AES\_256\_GCM\_SHA384 (0xc030) | ECDH secp384r1 (eq. 7680 bits RSA) | FS |  |
| TLS\_ECDHE\_RSA\_WITH\_AES\_128\_GCM\_SHA256 (0xc02f) | ECDH secp256r1 (eq. 3072 bits RSA) | FS |  |
| TLS\_ECDHE\_RSA\_WITH\_AES\_256\_CBC\_SHA384 (0xc028) | ECDH secp384r1 (eq. 7680 bits RSA) | FS | **WEAK** |
| TLS\_ECDHE\_RSA\_WITH\_AES\_128\_CBC\_SHA256 (0xc027) | ECDH secp256r1 (eq. 3072 bits RSA) | FS | **WEAK** |
| TLS\_ECDHE\_RSA\_WITH\_AES\_256\_CBC\_SHA (0xc014) | ECDH secp384r1 (eq. 7680 bits RSA) | FS | **WEAK** |
| TLS\_ECDHE\_RSA\_WITH\_AES\_128\_CBC\_SHA (0xc013) | ECDH secp256r1 (eq. 3072 bits RSA) | FS | **WEAK** |
| TLS\_RSA\_WITH\_AES\_256\_GCM\_SHA384 (0x9d) |  |  | **WEAK** |
| TLS\_RSA\_WITH\_AES\_128\_GCM\_SHA256 (0x9c) |  |  | **WEAK** |
| TLS\_RSA\_WITH\_AES\_256\_CBC\_SHA256 (0x3d) |  |  | **WEAK** |
| TLS\_RSA\_WITH\_AES\_128\_CBC\_SHA256 (0x3c) |  |  | **WEAK** |
| TLS\_RSA\_WITH\_AES\_256\_CBC\_SHA (0x35) |  |  | **WEAK** |
| TLS\_RSA\_WITH\_AES\_128\_CBC\_SHA (0x2f) |  |  | **WEAK** |

## Filter ciphers

To determine which of the default TLS 1.2 and TLS 1.3 ciphers to use and which to filter out, consider factors such as:

- The connector operating system.
- The TLS library.
- The application configuration.

To view the list of ciphers:

1. Use a protocol analyzer such as Wireshark to view specific requests to the connector.
2. Expand the **Client Hello** message.
