---
source: https://learn.microsoft.com/windows/security/security-foundations/certification/validations/fips-140-windows10
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iTtCgOvzTmiJhAM/DGj/sU3AsRI="
last_modified: Sat, 05 Dec 2026 17:05:01 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/certification/validations/fips-140-windows10
sha256: ac5bac7f31fde777a2a44f718050f4c7c6590c8b1839b7c8dbd8f3f204189bfc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FIPS 140 validated modules for Windows 10

The following tables list the completed FIPS 140 validations of cryptographic modules used in Windows 10, organized by major release of the operating system. The linked Security Policy document for each module provides details on the module capabilities and the policies the operator must follow to use the module in its FIPS approved mode of operation. For information on using the overall operating system in its FIPS approved mode, see [Use Windows in a FIPS approved mode of operation](../fips-140-validation#use-windows-in-a-fips-approved-mode-of-operation). For details on the FIPS approved algorithms used by each module, including CAVP algorithm certificates, see the module's linked Security Policy document or CMVP module certificate.

## Windows 10, version 21H1 (May 2021 Update)

Build: 10.0.19043. Validated Editions: Pro, Enterprise

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4825.pdf) | [#4825](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4825) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, ENT (P), HMAC, KAS, KAS-SSC, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4766.pdf) | [#4766](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4766) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, ENT (P), HMAC, KAS, KAS-SSC, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES |

## Windows 10, version 20H2 (October 2020 Update)

Build: 10.0.19042. Validated Editions: Pro, Enterprise

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4825.pdf) | [#4825](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4825) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, ENT (P), HMAC, KAS, KAS-SSC, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4766.pdf) | [#4766](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4766) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, ENT (P), HMAC, KAS, KAS-SSC, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES |

## Windows 10, version 2004 (May 2020 Update)

Build: 10.0.19041. Validated Editions: Home, Pro, Enterprise, Education

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4538.pdf) | [#4538](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4538) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3923.pdf) | [#3923](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3923) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4511.pdf) | [#4511](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4511) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4536.pdf) | [#4536](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4536) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4515.pdf) | [#4515](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4515) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4512.pdf) | [#4512](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4512) | FIPS Approved: AES, RSA, and SHS |
| [TCB Launcher](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4457.pdf) *Applies only to Enterprise Edition.* | [#4457](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4457) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4339.pdf) | [#4339](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4339) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4537](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4537) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4348.pdf) | [#4348](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4348) | FIPS Approved: AES, HMAC, KBKDF, RSA, and SHS |

## Windows 10, version 1909 (November 2019 Update)

Build: 10.0.18363. Validated Editions: Home, Pro, Enterprise, Education

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4538.pdf) | [#4538](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4538) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3923.pdf) | [#3923](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3923) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4511.pdf) | [#4511](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4511) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4536.pdf) | [#4536](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4536) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4515.pdf) | [#4515](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4515) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4512.pdf) | [#4512](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4512) | FIPS Approved: AES, RSA, and SHS |
| [TCB Launcher](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4457.pdf) *Applies only to Enterprise Edition.* | [#4457](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4457) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4339.pdf) | [#4339](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4339) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4537](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4537) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4348.pdf) | [#4348](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4348) | FIPS Approved: AES, HMAC, KBKDF, RSA, and SHS |

## Windows 10, version 1903 (May 2019 Update)

Build: 10.0.18362. Validated Editions: Home, Pro, Enterprise, Education

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4538.pdf) | [#4538](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4538) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3923.pdf) | [#3923](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3923) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4511.pdf) | [#4511](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4511) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4536.pdf) | [#4536](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4536) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4515.pdf) | [#4515](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4515) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4512.pdf) | [#4512](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4512) | FIPS Approved: AES, RSA, and SHS |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4339.pdf) | [#4339](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4339) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |
| [Virtual TPM](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4537.pdf) | [#4537](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4537) | FIPS Approved: AES, CKG, CVL, DRBG, ECDSA, HMAC, KAS, KBKDF, KTS, RSA, and SHS; Other Allowed: NDRNG |
| [Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4348.pdf) | [#4348](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4348) | FIPS Approved: AES, HMAC, KBKDF, RSA, and SHS |

## Windows 10, version 1809 (October 2018 Update)

Build: 10.0.17763. Validated Editions: Home, Pro, Enterprise, Education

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

## Windows 10, version 1803 (April 2018 Update)

Build: 10.0.17134. Validated Editions: Home, Pro, Enterprise, Education

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3092.pdf) | [#3092](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3092) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3089.pdf) | [#3089](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3089) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3195.pdf) | [#3195](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3195) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3197.pdf) | [#3197](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3197) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3196.pdf) | [#3196](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3196) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3096.pdf) | [#3096](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3096) | FIPS Approved: AES, RSA, and SHS |
| [Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3480.pdf) | [#3480](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3480) | FIPS Approved: AES, CKG, DRBG, RSA, and SHS; Other Allowed: NDRNG |

## Windows 10, version 1709 (Fall Creators Update)

Build: 10.0.16299. Validated Editions: Home, Pro, Enterprise, Education, S, Surface Hub, Mobile

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3092.pdf) | [#3092](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3092) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3089.pdf) | [#3089](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3089) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3195.pdf) | [#3195](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3195) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3197.pdf) | [#3197](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3197) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3196.pdf) | [#3196](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3196) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3096.pdf) | [#3096](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3096) | FIPS Approved: AES, RSA, and SHS |
| [Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3091.pdf) | [#3091](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3091) | FIPS Approved: AES, RSA, and SHS |
| [Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3194.pdf) | [#3194](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3194) | FIPS Approved: AES, RSA, and SHS; Other Allowed: NDRNG |

## Windows 10, version 1703 (Creators Update)

Build: 10.0.15063. Validated Editions: Home, Pro, Enterprise, Education, S, Surface Hub, Mobile

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3092.pdf) *Applies only to Pro, Enterprise, Education, S, Mobile, and Surface Hub Editions.* | [#3092](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3092) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3089.pdf) | [#3089](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3089) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3093.pdf) (ci.dll) | [#3093](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3093) | FIPS Approved: AES, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3095.pdf) (bcryptprimitives.dll and ncryptsslp.dll) | [#3095](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3095) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3094.pdf) (cng.sys) | [#3094](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3094) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3096.pdf) (skci.dll) *Applies only to Pro, Enterprise, Education, and S Editions.* | [#3096](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3096) | FIPS Approved: AES, RSA, and SHS |
| [Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3090.pdf) | [#3090](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3090) | FIPS Approved: AES, RSA, and SHS |
| [Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3091.pdf) *Applies only to Home, Pro, Enterprise, Education, and S Editions.* | [#3091](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3091) | FIPS Approved: AES, RSA, and SHS |

## Windows 10, version 1607 (Anniversary Update)

Build: 10.0.14393.1770. Validated Editions: Windows 10 (Home/Consumer), Pro, Enterprise, Enterprise LTSB, Mobile

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3502.pdf) (winload) | [#3502](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3502) | FIPS Approved: AES, RSA, and SHS; Other Allowed: NDRNG |
| [BitLocker Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3501.pdf) (winresume) *Applies only to Home, Pro, Enterprise, and Enterprise LTSB Editions.* | [#3501](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3501) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3487.pdf) | [#3487](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3487) | FIPS Approved: AES, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3510.pdf) (ci.dll) | [#3510](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3510) | FIPS Approved: AES, RSA, and SHS |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3513.pdf) (skci.dll) *Applies only to Pro, Enterprise, and Enterprise LTSB Editions.* | [#3513](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3513) | FIPS Approved: RSA and SHS; Other Allowed: MD5 |

Build: 10.0.14393. Validated Editions: Windows 10 (Home/Consumer), Pro, Enterprise, Enterprise LTSB, Mobile

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2934.pdf) (dumpfve.sys) *Applies only to Pro, Enterprise, Enterprise LTSB, and Mobile Editions.* | [#2934](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2934) | FIPS Approved: AES |
| [BitLocker Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2932.pdf) (winload) | [#2932](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2932) | FIPS Approved: AES, RSA, and SHS; Other Allowed: NDRNG |
| [BitLocker Windows Resume](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2933.pdf) (winresume) *Applies only to Home, Pro, Enterprise, and Enterprise LTSB Editions.* | [#2933](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2933) | FIPS Approved: AES, RSA, and SHS; Other Allowed: MD5 |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2931.pdf) | [#2931](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2931) | FIPS Approved: AES, HMAC, PBKDF, RSA, and SHS; Other Allowed: MD5, Non-Compliant PBKDF, and VMK KDF |
| [Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2935.pdf) (ci.dll) | [#2935](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2935) | FIPS Approved: RSA and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2937.pdf) (bcryptprimitives.dll and ncryptsslp.dll) | [#2937](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2937) | FIPS Approved: AES, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5 and MD5 |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2936.pdf) (cng.sys) | [#2936](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2936) | FIPS Approved: AES, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2938.pdf) (skci.dll) *Applies only to Pro, Enterprise, and Enterprise LTSB Editions.* | [#2938](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2938) | FIPS Approved: RSA and SHS; Other Allowed: MD5 |

## Windows 10, version 1511 (November Update)

Build: 10.0.10586.1176. Validated Editions: Home, Pro, Enterprise, Enterprise LTSB, Mobile, Surface Hub

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3451.pdf) (winload) | [#3451](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3451) | FIPS Approved: AES, RSA, and SHS |
| [BitLocker Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3464.pdf) (winresume) *Applies only to Home, Pro, and Enterprise Editions.* | [#3464](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3464) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3447.pdf) | [#3447](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3447) | FIPS Approved: AES, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3469.pdf) (ci.dll) | [#3469](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3469) | FIPS Approved: AES, RSA, and SHS |

Build: 10.0.10586. Validated Editions: Home, Pro, Enterprise, Enterprise LTSB, Mobile, Surface Hub

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2703.pdf) (dumpfve.sys) *Applies only to Pro, Enterprise, Mobile, and Surface Hub Editions.* | [#2703](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2703) | FIPS Approved: AES |
| [BitLocker Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2701.pdf) (winload) *Applies only to Home, Pro, Enterprise, Mobile, and Surface Hub Editions.* | [#2701](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2701) | FIPS Approved: AES, RSA, and SHS; Other Allowed: MD5 and NDRNG |
| [BitLocker Windows Resume](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2702.pdf) (winresume) *Applies only to Home, Pro, and Enterprise Editions.* | [#2702](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2702) | FIPS Approved: AES, RSA, and SHS; Other Allowed: MD5 |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2700.pdf) *Applies only to Home, Pro, Enterprise, Mobile, and Surface Hub Editions.* | [#2700](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2700) | FIPS Approved: AES, HMAC, PBKDF, RSA, and SHS; Other Allowed: MD5, Non-Compliant KDF, and Non-Compliant PBKDF |
| [Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2604.pdf) (ci.dll) | [#2604](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2604) | FIPS Approved: RSA and SHS; Other Allowed: Non-Compliant AES and MD5 |
| [Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2605.pdf) (bcryptprimitives.dll and ncryptsslp.dll) | [#2606](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2606) | FIPS Approved: AES, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2605.pdf) (cng.sys) | [#2605](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2605) | FIPS Approved: AES, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2607.pdf) (skci.dll) *Applies only to Enterprise and Enterprise LTSB Editions.* | [#2607](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2607) | FIPS Approved: RSA and SHS |

## Windows 10, version 1507

Build: 10.0.10240.17643. Validated Editions: Enterprise LTSB

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3427.pdf) (winload) | [#3427](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3427) | FIPS Approved: AES, RSA, and SHS; Other Allowed: NDRNG |
| [BitLocker Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3426.pdf) (winresume) | [#3426](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3426) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3415.pdf) | [#3415](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3415) | FIPS Approved: AES, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3437.pdf) (ci.dll) | [#3437](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3437) | FIPS Approved: AES, RSA, and SHS |

Build: 10.0.10240. Validated Editions: Home, Pro, Enterprise, Enterprise LTSB, Mobile, and Surface Hub

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2603.pdf) (dumpfve.sys) *Applies only to Pro, Enterprise, and Enterprise LTSB Editions.* | [#2603](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2603) | FIPS Approved: AES |
| [BitLocker Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2601.pdf) (winload) *Applies only to Home, Pro, Enterprise, and Enterprise LTSB Editions.* | [#2601](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2601) | FIPS Approved: AES, RSA, and SHS; Other Allowed: MD5 and NDRNG |
| [BitLocker Windows Resume](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2602.pdf) (winresume) *Applies only to Home, Pro, Enterprise, and Enterprise LTSB Editions.* | [#2602](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2602) | FIPS Approved: AES, RSA, and SHS; Other Allowed: MD5 |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2600.pdf) *Applies only to Home, Pro, Enterprise, and Enterprise LTSB Editions.* | [#2600](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2600) | FIPS Approved: AES, HMAC, KTS, PBKDF, RSA, and SHS; Other Allowed: MD5, Non-Compliant KDF, and Non-Compliant PBKDF |
| [Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2604.pdf) (ci.dll) | [#2604](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2604) | FIPS Approved: RSA and SHS; Other Allowed: Non-Compliant AES and MD5 |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2606.pdf) (bcryptprimitives.dll and ncryptsslp.dll) | [#2606](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2606) | FIPS Approved: AES, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2605.pdf) (cng.sys) | [#2605](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2605) | FIPS Approved: AES, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other Allowed: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2607.pdf) (skci.dll) *Applies only to Enterprise and Enterprise LTSB Editions.* | [#2607](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2607) | FIPS Approved: RSA and SHS |
