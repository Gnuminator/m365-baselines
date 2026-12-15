---
source: https://learn.microsoft.com/windows/security/security-foundations/certification/validations/fips-140-windows11
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1YQOA1HevGHaQIX3Lgse6s6T4Tw="
last_modified: Fri, 04 Dec 2026 04:14:38 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/certification/validations/fips-140-windows11
sha256: 3d0e424c1480bc7c4df06ca6a2aa7f5de14a363c6547aff64ec80be15f2f0516
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FIPS 140 validated modules for Windows 11

The following tables list the completed FIPS 140 validations of cryptographic modules used in Windows 11, organized by major release of the operating system. The linked Security Policy document for each module provides details on the module capabilities and the policies the operator must follow to use the module in its FIPS approved mode of operation. For information on using the overall operating system in its FIPS approved mode, see [Use Windows in a FIPS approved mode of operation](../fips-140-validation#use-windows-in-a-fips-approved-mode-of-operation). For details on the FIPS approved algorithms used by each module, including CAVP algorithm certificates, see the module's linked Security Policy document or CMVP module certificate.

## Windows 11, version 22H2

Build: 10.0.22621.1. Validated Editions: Enterprise, Home, IoT Enterprise, Pro, and Education.

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5404.pdf) | [#5404](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5404) | FIPS Approved: AES-CBC, AES-CCM, AES-XTS Testing Revision 2.0, Counter DRBG, HMAC-SHA2-256, PBKDF, RSA SigVer (FIPS186-4), SHA-1, SHA2-256, SHA2-384, SHA2-512 |
| [Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5405.pdf) | [#5405](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5405) | FIPS Approved: AES-CBC, AES-CCM, AES-GCM, AES-XTS Testing Revision 2.0, Counter DRBG, RSA SigVer (FIPS186-4), SHA-1, SHA2-256, SHA2-384, SHA2-512 |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5406.pdf) | [#5406](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5406) | FIPS Approved: RSA SigVer (FIPS186-4), SHA-1, SHA2-256, SHA2-384, SHA2-512 |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5407.pdf) | [#5407](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5407) | FIPS Approved: RSA SigVer (FIPS186-4), SHA-1, SHA2-256, SHA2-384, SHA2-512 |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5408.pdf) | [#5408](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5408) | FIPS Approved: AES-CBC, AES-CCM, AES-CFB128, AES-CFB8, AES-CMAC, AES-CTR, AES-ECB, AES-GCM, AES-GMAC, AES-KW, AES-XTS Testing Revision 2.0, Counter DRBG, ECDSA KeyGen (FIPS186-4), ECDSA KeyVer (FIPS186-4), ECDSA SigGen (FIPS186-4), ECDSA SigVer (FIPS186-4), HMAC-SHA-1, HMAC-SHA2-256, HMAC-SHA2-384, HMAC-SHA2-512, KAS-ECC Sp800-56Ar3, KAS-ECC-SSC Sp800-56Ar3, KAS-FFC Sp800-56Ar3, KAS-FFC-SSC Sp800-56Ar3, KDA HKDF SP800-56Cr2, KDF IKEv1, KDF IKEv2, KDF SP800-108, KDF TLS, PBKDF, RSA Decryption Primitive, RSA KeyGen (FIPS186-4), RSA SigGen (FIPS186-4), RSA Signature Primitive, RSA SigVer (FIPS186-4), Safe Primes Key Generation, SHA-1, SHA2-256, SHA2-384, SHA2-512, TLS v1.2 KDF RFC7627 |
| [BitLocker Dump Filter](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5409.pdf) | [#5409](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5409) | FIPS Approved: AES-CBC, AES-XTS Testing Revision 2.0, RSA SigVer (FIPS186-4), SHA2-256 |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5410.pdf) | [#5410](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5410) | FIPS Approved: AES-CBC, AES-CCM, AES-CFB128, AES-CFB8, AES-CMAC, AES-CTR, AES-ECB, AES-GCM, AES-GMAC, AES-KW, AES-XTS Testing Revision 2.0, Counter DRBG, DSA KeyGen (FIPS186-4), DSA PQGGen (FIPS186-4), DSA PQGVer (FIPS186-4), ECDSA KeyGen (FIPS186-4), ECDSA KeyVer (FIPS186-4), ECDSA SigGen (FIPS186-4), ECDSA SigVer (FIPS186-4), HMAC-SHA-1, HMAC-SHA2-256, HMAC-SHA2-384, HMAC-SHA2-512, KAS-ECC Sp800-56Ar3, KAS-ECC-SSC Sp800-56Ar3, KAS-FFC Sp800-56Ar3, KAS-FFC-SSC Sp800-56Ar3, KDA HKDF SP800-56Cr2, KDF IKEv1, KDF IKEv2, KDF SP800-108, KDF TLS, PBKDF, RSA Decryption Primitive, RSA KeyGen (FIPS186-4), RSA SigGen (FIPS186-4), RSA Signature Primitive, RSA SigVer (FIPS186-4), Safe Primes Key Generation, SHA-1, SHA2-256, SHA2-384, SHA2-512, TLS v1.2 KDF RFC7627 |

## Windows 11, version 21H2

Build: 10.0.22000. Validated Edition: Windows 11

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4546.pdf) | [#4546](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4546) | FIPS Approved: AES, CKG, HMAC, PBKDF, RSA, and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4825.pdf) | [#4825](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4825) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, ENT (P), HMAC, KAS, KAS-SSC, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp4766.pdf) | [#4766](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4766) | FIPS Approved: AES, CKG, CVL, DRBG, DSA, ECDSA, ENT (P), HMAC, KAS, KAS-SSC, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES |
