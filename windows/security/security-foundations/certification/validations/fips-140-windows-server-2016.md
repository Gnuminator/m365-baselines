---
source: https://learn.microsoft.com/windows/security/security-foundations/certification/validations/fips-140-windows-server-2016
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/HE/ghU7WuEYmKlL11u5IbaLXMM="
last_modified: Sat, 05 Dec 2026 17:26:28 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/certification/validations/fips-140-windows-server-2016
sha256: ca925a87491c5c28eec949f25ae74ace41d97d60cc20504369c3fbba846e75a0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FIPS 140 validated modules for Windows Server 2016

The following tables list the completed FIPS 140 validations of cryptographic modules used in Windows Server 2016, organized by major release of the operating system. The linked Security Policy document for each module provides details on the module capabilities and the policies the operator must follow to use the module in its FIPS approved mode of operation. For information on using the overall operating system in its FIPS approved mode, see [Use Windows in a FIPS approved mode of operation](../fips-140-validation#use-windows-in-a-fips-approved-mode-of-operation). For details on the FIPS approved algorithms used by each module, including CAVP algorithm certificates, see the module's linked Security Policy document or CMVP module certificate.

## Windows Server 2016

Build: 10.0.14393.1770. Validated Editions: Standard, Datacenter, Storage Server.

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Windows OS Loader](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3502.pdf) (winload) | [#3502](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3502) | FIPS Approved: AES, RSA, and SHS; Other Allowed: NDRNG |
| [BitLocker Windows Resume](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3501.pdf) (winresume) | [#3501](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3501) | FIPS Approved: AES, RSA, and SHS |
| [Boot Manager](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3487.pdf) | [#3487](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3487) | FIPS Approved: AES, HMAC, PBKDF, RSA, and SHS |
| [Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3510.pdf) (ci.dll) | [#3510](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3510) | FIPS Approved: AES, RSA, and SHS |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp3513.pdf) (skci.dll) | [#3513](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/3513) | FIPS Approved: RSA and SHS; Other Allowed: MD5 |

Build: 10.0.14393. Validated Editions: Standard, Datacenter, Storage Server.

| Cryptographic Module (linked to Security Policy document) | CMVP Certificate # | Validated Algorithms |
| --- | --- | --- |
| [BitLocker Dump Filter](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2934.pdf) (dumpfve.sys) | [#2934](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2934) | FIPS Approved: AES |
| [BitLocker Windows OS Loader](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2932.pdf) (winload) | [#2932](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2932) | FIPS Approved: AES, RSA, and SHS; Other: NDRNG |
| [BitLocker Windows Resume](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2933.pdf) (winresume) | [#2933](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2934) | FIPS Approved: AES, RSA, and SHS; Other: MD5 |
| [Boot Manager](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2931.pdf) | [#2931](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2931) | FIPS Approved: AES, HMAC, PBKDF, RSA, and SHS; Other: MD5, Non-Compliant PBKDF, and VMK KDF |
| [Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2935.pdf) (ci.dll) | [#2935](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2935) | FIPS Approved: RSA and SHS |
| [Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2937.pdf) (bcryptprimitives.dll and ncryptsslp.dll) | [#2937](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2937) | FIPS Approved: AES, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other: HMAC-MD5 and MD5. |
| [Kernel Mode Cryptographic Primitives Library](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2936.pdf) (cng.sys) | [#2936](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2936) | FIPS Approved: AES, CVL, DRBG, DSA, ECDSA, HMAC, KAS, KBKDF, KTS, PBKDF, RSA, SHS, and Triple-DES; Other: HMAC-MD5, MD5, and NDRNG |
| [Secure Kernel Code Integrity](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2938.pdf) (skci.dll) | [#2938](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2938) | FIPS Approved: RSA and SHS; Other: MD5 |
