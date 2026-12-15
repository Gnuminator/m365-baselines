---
source: https://learn.microsoft.com/windows/security/security-foundations/certification/validations/fips-140-windows-server-2019
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "yT8/gYBAsIgJfWn/xggnm6cAVQw="
last_modified: Fri, 04 Dec 2026 19:03:32 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/certification/validations/fips-140-windows-server-2019
sha256: a1d03a63b989f7f1b346c0a94a854f38d1e8eec7e096d194b9a8fc806f120eb2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FIPS 140 validated modules for Windows Server 2019

The following tables list the completed FIPS 140 validations of cryptographic modules used in Windows Server 2019, organized by major release of the operating system. The linked Security Policy document for each module provides details on the module capabilities and the policies the operator must follow to use the module in its FIPS approved mode of operation. For information on using the overall operating system in its FIPS approved mode, see [Use Windows in a FIPS approved mode of operation](../fips-140-validation#use-windows-in-a-fips-approved-mode-of-operation). For details on the FIPS approved algorithms used by each module, see its linked Security Policy document or module certificate.

## Windows Server 2019

Builds: 10.0.17763.10021 and 10.0.17763.10127. Validated Edition: Datacenter Core

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4688.pdf) | [#4688](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4688) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4484.pdf) | [#4484](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4484) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4602.pdf) | [#4602](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4602) | FIPS Approved: RSA and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4687.pdf) | [#4687](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4687) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: ECDH and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4670.pdf) | [#4670](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4670) | AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: ECDH |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4640.pdf) | [#4640](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4640) | FIPS Approved: RSA and SHS |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4686.pdf) | [#4686](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4686) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4545.pdf) | [#4545](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4545) | FIPS Approved: AES, RSA, and SHS; Other Allowed: NDRNG |

Build: 10.0.17763.107. Validated Editions: Standard Core, Datacenter Core

| Cryptographic Module (linked to Security Policy document) | Version | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3092.pdf) | 10.0.17763 | [#3092](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3092) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3089.pdf) | 10.0.17763 | [#3089](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3089) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3644.pdf) | 10.0.17763 | [#3644](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3644) | FIPS Approved: RSA and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3197.pdf) | 10.0.17763 | [#3197](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3197) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3196.pdf) | 10.0.17763 | [#3196](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3196) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3651.pdf) | 10.0.17763 | [#3651](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3651) | FIPS Approved: RSA and SHS |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3690.pdf) | 10.0.17763 | [#3690](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3690) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3615.pdf) | 10.0.17763 | [#3615](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3615) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |
