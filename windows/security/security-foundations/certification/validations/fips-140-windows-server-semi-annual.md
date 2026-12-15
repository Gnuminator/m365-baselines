---
source: https://learn.microsoft.com/windows/security/security-foundations/certification/validations/fips-140-windows-server-semi-annual
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/lTbUs6m4eupppsrd0Xa6ojabbI="
last_modified: Sat, 05 Dec 2026 17:04:53 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/certification/validations/fips-140-windows-server-semi-annual
sha256: 2c69d0d22368805b4320e3f5fcd067a0161ac863198934d45558c0c892f7b0ca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FIPS 140 validated modules for Windows Server Semi-Annual Releases

The following tables list the completed FIPS 140 validations of cryptographic modules used in Windows Server semi-annual releases, organized by major release of the operating system. The linked Security Policy document for each module provides details on the module capabilities and the policies the operator must follow to use the module in its FIPS approved mode of operation. For information on using the overall operating system in its FIPS approved mode, see [Use Windows in a FIPS approved mode of operation](../fips-140-validation#use-windows-in-a-fips-approved-mode-of-operation). For details on the FIPS approved algorithms used by each module, including CAVP algorithm certificates, see the module's linked Security Policy document or CMVP module certificate.

## Windows Server, version 20H2

Build: 10.0.19042. Validated Editions: Standard Core, Datacenter Core

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4825.pdf) | [#4825](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4825) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, ENT (P), HMAC, KAS, KAS-SSC, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4766.pdf) | [#4766](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4766) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, ENT (P), HMAC, KAS, KAS-SSC, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES |

## Windows Server, version 2004

Build: 10.0.19041. Validated Editions: Standard Core, Datacenter Core

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4538](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4538) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3923.pdf) | [#3923](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3923) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4511.pdf) | [#4511](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4511) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4536.pdf) | [#4536](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4536) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4515.pdf) | [#4515](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4515) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4512.pdf) | [#4512](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4512) | FIPS Approved: AES, RSA, and SHS |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4537](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4537) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4339.pdf) | [#4339](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4339) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |

## Windows Server, version 1909

Build: 10.0.18363. Validated Editions: Standard Core, Datacenter Core

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4538](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4538) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3923.pdf) | [#3923](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3923) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4511.pdf) | [#4511](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4511) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4536.pdf) | [#4536](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4536) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4515.pdf) | [#4515](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4515) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4512.pdf) | [#4512](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4512) | FIPS Approved: AES, RSA, and SHS |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4537](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4537) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4339.pdf) | [#4339](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4339) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |

## Windows Server, version 1903

Build: 10.0.18362. Validated Editions: Standard Core, Datacenter Core

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4538](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4538) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3923.pdf) | [#3923](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3923) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4511.pdf) | [#4511](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4511) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4536.pdf) | [#4536](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4536) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4515.pdf) | [#4515](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4515) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4512.pdf) | [#4512](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4512) | FIPS Approved: AES, RSA, and SHS |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4537](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4537) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4339.pdf) | [#4339](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4339) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |

## Windows Server, version 1809

Build: 10.0.17763. Validated Editions: Standard Core, Datacenter Core

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3092.pdf) | [#3092](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3092) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3089.pdf) | [#3089](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3089) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3644.pdf) | [#3644](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3644) | FIPS Approved: RSA and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3197.pdf) | [#3197](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3197) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3196.pdf) | [#3196](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3196) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3651.pdf) | [#3651](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3651) | FIPS Approved: RSA and SHS |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3690.pdf) | [#3690](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3690) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3615.pdf) | [#3615](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3615) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |

## Windows Server, version 1803

Build: 10.0.17134. Validated Editions: Standard Core, Datacenter Core

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3092.pdf) | [#3092](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3092) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3089.pdf) | [#3089](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3089) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3195.pdf) | [#3195](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3195) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3197.pdf) | [#3197](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3197) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3196.pdf) | [#3196](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3196) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3096.pdf) | [#3096](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3096) | FIPS Approved: AES, RSA, and SHS |
| [Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3480.pdf) | [#3480](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3480) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |

## Windows Server, version 1709

Build: 10.0.16299. Validated Editions: Standard Core, Datacenter Core

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3092.pdf) | [#3092](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3092) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3089.pdf) | [#3089](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3089) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3195.pdf) | [#3195](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3195) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3197.pdf) | [#3197](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3197) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3196.pdf) | [#3196](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3196) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3096.pdf) | [#3096](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3096) | FIPS Approved: AES, RSA, and SHS |
| [Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3194.pdf) | [#3194](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3194) | FIPS Approved: AES, RSA, and SHS; Other Allowed: NDRNG |
