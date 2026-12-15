---
source: https://learn.microsoft.com/windows/security/security-foundations/certification/validations/fips-140-other-products
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ybwL7fZsorV06gV+2bCYGv2MHmY="
last_modified: Sat, 05 Dec 2026 17:05:45 GMT
learn_updated_at: 2024-08-15T17:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/certification/validations/fips-140-other-products
sha256: 50e63504e17199091af05613e39b7c275117264664c00071dac8a242030ae732
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FIPS 140 validated modules for other products

The following tables list the completed FIPS 140 validations in products other than Windows and Windows Server that leverage the Windows cryptographic modules. The linked Security Policy document for each module provides details on the module capabilities and the policies the operator must follow to use the module in its FIPS approved mode of operation. For details on the FIPS approved algorithms used by each module, including CAVP algorithm certificates, see the module's linked Security Policy document or CMVP module certificate.

## Windows Embedded Compact 7 and Windows Embedded Compact 8

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| Cryptographic Primitives Library (bcrypt.dll) | [7.00.2872 and 8.00.6246](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2956.pdf) | [2956](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2956) |
| Enhanced Cryptographic Provider | [7.00.2872 and 8.00.6246](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2957.pdf) | [2957](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2957) |

## Windows CE 6.0 and Windows Embedded Compact 7

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| Enhanced Cryptographic Provider | [6.00.1937 and 7.00.1687](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp825.pdf) | [825](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/825) |

## Outlook Cryptographic Provider

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| Outlook Cryptographic Provider (EXCHCSP) | [SR-1A (3821)](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp110.pdf) | [110](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/110) |
