---
source: https://learn.microsoft.com/windows-365/enterprise/encryption
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WCUf/JtyT5q7YL5Z/yj9ULyzdVA="
last_modified: Fri, 04 Dec 2026 14:44:40 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/encryption
sha256: 81a442c4d77857fa159ee478892924af6c97b61f400d5324485c7176d7264f24
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data encryption in Windows 365

Windows 365 encrypts data at rest and in transit as explained in this article.

## Encryption of data at rest

To help you protect your organization's data, Windows 365 Enterprise and Business Cloud PC disks are encrypted with [Azure Storage server-side encryption (SSE)](/en-us/azure/storage/common/storage-service-encryption) and [host-based encryption](/en-us/azure/virtual-machines/disk-encryption-overview#comparison).

This storage layer encryption provides the following benefits:

- When data is persisted to the cloud, data at rest on your Microsoft-hosted Cloud PC's disk is automatically encrypted.
- Windows 365 Cloud PC disks are encrypted transparently using 256-bit Advanced Encryption Standard (AES) encryption, a modern block cipher, and is FIPS 140-2 compliant. The encryption at this layer doesn't affect Cloud PC performance.
- The encryption is applied to every Cloud PC in every region at no extra cost.

The following Windows 365 Enterprise and Business objects are automatically encrypted-at-rest with platform-managed keys:

- Disks
- Snapshots
- Images

Windows 365 as a service treats all data stored on Windows 365 disks as customer content. For more information, see [Privacy and personal data in Windows 365](privacy-personal-data).

Note

BitLocker is not supported as an encryption option for Windows 365 Cloud PCs. For more information, see [using Windows 10 virtual machines in Intune](https://go.microsoft.com/fwlink/?linkid=2188944).

## Encryption of data in transit

Windows 365 uses the Transport Layer Security (TLS) protocol to protect data in transit. TLS provides:

- Strong authentication
- Message privacy and integrity (enabling detection of message tampering, interception, and forgery)
- Interoperability
- Algorithm flexibility
- Ease of deployment and use

TLS 1.2 is used for all connections started from Windows 365 to the Azure Virtual Desktop infrastructure components. These components use the same TLS 1.2 ciphers as [Azure Front Door](/en-us/azure/frontdoor/concept-end-to-end-tls#supported-cipher-suites). Additional technical details on the cipher suites are available at [Microsoft 365 technical reference details about encryption](/en-us/purview/technical-reference-details-about-encryption#tls-cipher-suites-supported-by-microsoft-365). For the reverse connect transport, TLS 1.3 is supported. For more details see [Understanding Azure Virtual Desktop connectivity](/en-us/azure/virtual-desktop/network-connectivity).
