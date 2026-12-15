---
source: https://learn.microsoft.com/windows/security/security-foundations/certification/validations/fips-140-windows-server-previous
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bIbahxN0opqibsUvHQcnBdEtkac="
last_modified: Sat, 05 Dec 2026 17:40:09 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/certification/validations/fips-140-windows-server-previous
sha256: 8d5eb75334fbdf51fd8aa51cc695ddc17fa4a198ea547a45404c4a375d555f38
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FIPS 140 validated modules for previous Windows Server versions

The following tables list the completed FIPS 140 validations of cryptographic modules used in versions of Windows Server prior to Windows Server 2016, organized by major release of the operating system. The linked Security Policy document for each module provides details on the module capabilities and the policies the operator must follow to use the module in its FIPS approved mode of operation. For information on using the overall operating system in its FIPS approved mode, see [Use Windows in a FIPS approved mode of operation](../fips-140-validation#use-windows-in-a-fips-approved-mode-of-operation). For details on the FIPS approved algorithms used by each module, including CAVP algorithm certificates, see the module's linked Security Policy document or CMVP module certificate.

## Windows Server 2012 R2

Validated Editions: Server, Storage Server, StorSimple 8000 Series, Azure StorSimple Virtual Array Windows Server 2012 R2

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| BitLocker Dump Filter (dumpfve.sys) *Doesn't apply to Azure StorSimple Virtual Array Windows Server 2012 R2* | [6.3.9600 6.3.9600.17031](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2354.pdf) | [2354](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2354) |
| BitLocker Windows OS Loader (winload) | [6.3.9600 6.3.9600.17031](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2352.pdf) | [2352](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2352) |
| BitLocker Windows Resume (winresume) *Doesn't apply to Azure StorSimple Virtual Array Windows Server 2012 R2* | [6.3.9600 6.3.9600.17031](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2353.pdf) | [2353](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2353) |
| Boot Manager | [6.3.9600 6.3.9600.17031](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2351.pdf) | [2351](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2351) |
| Code Integrity (ci.dll) | [6.3.9600 6.3.9600.17031](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2355.pdf) | [2355](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2355) |
| Cryptographic Primitives Library (bcryptprimitives.dll and ncryptsslp.dll) | [6.3.9600 6.3.9600.17031](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2357.pdf) | [2357](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2357) |
| Kernel Mode Cryptographic Primitives Library (cng.sys) | [6.3.9600 6.3.9600.17042](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp2356.pdf) | [2356](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2356) |

## Windows Server 2012

Validated Editions: Server, Storage Server

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| BitLocker Dump Filter (DUMPFVE.SYS) | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1899.pdf) | [1899](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1899.pdf) |
| BitLocker Windows OS Loader (WINLOAD) | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1896.pdf) | [1896](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1896.pdf) |
| BitLocker Windows Resume (WINRESUME) | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1898.pdf) | [1898](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1898.pdf) |
| Boot Manager | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1895.pdf) | [1895](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1895.pdf) |
| Code Integrity (CI.DLL) | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1897.pdf) | [1897](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1897.pdf) |
| Enhanced Cryptographic Provider (RSAENH.DLL) | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1894.pdf) | [1894](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1894.pdf) |
| Enhanced DSS and Diffie-Hellman Cryptographic Provider (DSSENH.DLL) | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1893.pdf) | [1893](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1893.pdf) |
| Cryptographic Primitives Library (BCRYPTPRIMITIVES.DLL) | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1892.pdf) | [1892] |
| Kernel Mode Cryptographic Primitives Library (cng.sys) | [6.2.9200](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1891.pdf) | [1891](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1891) |

## Windows Server 2008 R2

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| BitLocker Drive Encryption | [6.1.7600.16385, 6.1.7600.16429, 6.1.7600.16757, 6.1.7600.20536, 6.1.7600.20873, 6.1.7600.20897, 6.1.7600.20916, 6.1.7601.17514, 6.1.7601.17556, 6.1.7601.21634, 6.1.7601.21655 or 6.1.7601.21675](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1339.pdf) | [1339](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1339) |
| Boot Manager (bootmgr) | [6.1.7600.16385 or 6.1.7601.17514](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1321.pdf) | [1321](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1321) |
| Cryptographic Primitives Library (bcryptprimitives.dll) | [66.1.7600.16385 or 6.1.7601.17514](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1336.pdf) | [1336](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1336) |
| Enhanced Cryptographic Provider (RSAENH) | [6.1.7600.16385](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1337.pdf) | [1337](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1337) |
| Enhanced DSS and Diffie-Hellman Cryptographic Provider (DSSENH) | [6.1.7600.16385](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1338.pdf) | [1338](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1338) |
| Kernel Mode Cryptographic Primitives Library (cng.sys) | [6.1.7600.16385, 6.1.7600.16915, 6.1.7600.21092, 6.1.7601.17514, 6.1.7601.17919, 6.1.7601.17725, 6.1.7601.21861 and 6.1.7601.22076](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1335.pdf) | [1335](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1335) |
| Winload OS Loader (winload.exe) | [6.1.7600.16385, 6.1.7600.16757, 6.1.7600.20897, 6.1.7600.20916, 6.1.7601.17514, 6.1.7601.17556, 6.1.7601.21655 and 6.1.7601.21675](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1333.pdf) | [1333](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1333) |

## Windows Server 2008

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| Boot Manager (bootmgr) | [6.0.6001.18000, 6.0.6002.18005 and 6.0.6002.22497](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1004.pdf) | [1004](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1004) |
| Code Integrity (ci.dll) | [6.0.6001.18000 and 6.0.6002.18005](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1006.pdf) | [1006](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1006) |
| Cryptographic Primitives Library (bcrypt.dll) | [6.0.6001.22202, 6.0.6002.18005 and 6.0.6002.22872](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1008.pdf) | [1008](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1008) |
| Enhanced Cryptographic Provider (RSAENH) | [6.0.6001.22202 and 6.0.6002.18005](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1010.pdf) | [1010](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1010) |
| Enhanced DSS and Diffie-Hellman Cryptographic Provider (DSSENH) | [6.0.6001.18000 and 6.0.6002.18005](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1009.pdf) | [1009](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1009) |
| Kernel Mode Security Support Provider Interface (ksecdd.sys) | [6.0.6001.18709, 6.0.6001.18272, 6.0.6001.18796, 6.0.6001.22202, 6.0.6001.22450, 6.0.6001.22987, 6.0.6001.23069, 6.0.6002.18005, 6.0.6002.18051, 6.0.6002.18541, 6.0.6002.18643, 6.0.6002.22152, 6.0.6002.22742 and 6.0.6002.22869](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1007.pdf) | [1007](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1007) |
| Winload OS Loader (winload.exe) | [6.0.6001.18000, 6.0.6001.18606, 6.0.6001.22861, 6.0.6002.18005, 6.0.6002.18411, 6.0.6002.22497 and 6.0.6002.22596](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp1005.pdf) | [1005](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/1005) |

## Windows Server 2003 SP2

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| Enhanced Cryptographic Provider (RSAENH) | [5.2.3790.3959](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp868.pdf) | [868](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/868) |
| Enhanced DSS and Diffie-Hellman Cryptographic Provider (DSSENH) | [5.2.3790.3959](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp875.pdf) | [875](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/875) |
| Kernel Mode Cryptographic Module (FIPS.SYS) | [5.2.3790.3959](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp869.pdf) | [869](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/869) |

## Windows Server 2003 SP1

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| Enhanced Cryptographic Provider (RSAENH) | [5.2.3790.1830 \[Service Pack 1\])](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp382.pdf) | [382](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/382) |
| Enhanced DSS and Diffie-Hellman Cryptographic Provider (DSSENH) | [5.2.3790.1830 \[Service Pack 1\]](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp381.pdf) | [381](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/381) |
| Kernel Mode Cryptographic Module (FIPS.SYS) | [5.2.3790.1830 \[SP1\]](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp405.pdf) | [405](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/405) |

## Windows Server 2003

| Cryptographic Module | Version (link to Security Policy) | CMVP Certificate # |
| --- | --- | --- |
| Enhanced Cryptographic Provider (RSAENH) | [5.2.3790.0](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp382.pdf) | [382](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/382) |
| Enhanced DSS and Diffie-Hellman Cryptographic Provider (DSSENH) | [5.2.3790.0](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp381.pdf) | [381](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/381) |
| Kernel Mode Cryptographic Module (FIPS.SYS) | [5.2.3790.0](https://csrc.nist.gov/csrc/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp405.pdf) | [405](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/405) |
