---
source: https://learn.microsoft.com/windows/client-management/server-requirements-windows-mdm
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NIXAYthzvZMgZ7Za6CpjlSAhizM="
last_modified: Sat, 05 Dec 2026 08:59:10 GMT
learn_updated_at: 2025-08-04T17:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/server-requirements-windows-mdm
sha256: 0c1aa06562654ff15f37c1477dd44bbc630e70a006d5b53f0b257ddc528965ea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Server requirements for using OMA DM to manage Windows devices

The following list shows the general server requirements for using OMA DM to manage Windows devices:

- The OMA DM server must support the OMA DM v1.1.2 or later protocol.
- Secure Sockets Layer (TLS/SSL) must be on the OMA DM server, and it must provide server certificate-based authentication, data integrity check, and data encryption. If the certificate isn't issued by a public Certification Authority whose root certificate is preinstalled in the device, you must provision the enterprise root certificate in the device's Root store.
- To authenticate the client at the application level, you must use either Basic or MD5 client authentication.
- The server MD5 nonce must be renewed in each DM session. The DMClient sends the new server nonce for the next session to the server over the Status element in every DM session.
- The MD5 binary nonce is sent over XML B64 encoded format, but the octal form of the binary data should be used when the service calculates the hash.

    For more information about Basic or MD5 client authentication, MD5 hash, and MD5 nonce, see the OMA Device Management Security specification (OMA-TS-DM\_Security-V1\_2\_1-20080617-A), available from the [OMA website](https://go.microsoft.com/fwlink/p/?LinkId=526900).
- The server must support HTTPS.
