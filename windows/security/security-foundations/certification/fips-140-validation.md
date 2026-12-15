---
source: https://learn.microsoft.com/windows/security/security-foundations/certification/fips-140-validation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/gUAk8MFKLOh0vek0ckP/4/B7Bo="
last_modified: Fri, 04 Dec 2026 02:46:13 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/certification/fips-140-validation
sha256: d9d87d6b5851e5db7df3253ecdbd4a46b57c97f6747ff09b90a03dd49d5392b8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Federal Information Processing Standard (FIPS) 140 validation

## Federal Information Processing Standard (FIPS) at a glance

The Federal Information Processing Standard (FIPS) Publication 140 is a U.S. government standard that defines the minimum-security requirements for cryptographic modules in IT products. Microsoft is dedicated to adhering to the requirements in the FIPS 140 standard, consistently validating its cryptographic modules against FIPS 140 since the standard's inception. Microsoft products, including Windows 11, Windows Server, and many cloud services, use these cryptographic modules.

### Learn more

- [Windows FIPS 140 validation](/en-us/windows/security/security-foundations/certification/fips-140-validation)

## Federal Information Processing Standard (FIPS) in depth

This topic introduces FIPS 140 validation for the Windows cryptographic modules. The Windows cryptographic modules are used across different Microsoft products, including Windows client operating systems, Windows Server operating systems, and Azure cloud services.

Microsoft maintains an active commitment to meeting the requirements of the FIPS 140 standard, having validated cryptographic modules against it since it was first established in 2001. Windows cryptographic modules are validated under the [Cryptographic Module Validation Program (CMVP)](https://csrc.nist.gov/Projects/cryptographic-module-validation-program), a joint effort between the U.S. National Institute of Standards and Technology (NIST) and the Canadian Centre for Cyber Security (CCCS). The CMVP validates cryptographic modules against the Security Requirements for Cryptographic Modules (part of FIPS 140) and related FIPS cryptography standards. The NIST Information Technology Laboratory operates related programs that Microsoft also participates in: the [Cryptographic Algorithm Validation Program (CAVP)](https://csrc.nist.gov/Projects/cryptographic-algorithm-validation-program) certifies FIPS-approved cryptographic algorithms and the [Entropy Validation program](https://csrc.nist.gov/projects/cryptographic-module-validation-program/entropy-validations) certifies entropy sources to the NIST SP 800-90B standard.

## Windows client operating systems and cryptographic modules

The Windows client releases listed below include cryptographic modules that have completed FIPS 140 validation. Click on the release for details, including the CMVP certificate, Security Policy document, and algorithm scope for each module. When the CMVP certificate validation label includes the note *When operated in FIPS mode*, specific configuration and security rules outlined in the Security Policy must be followed.

#### Windows 11 releases

- [Windows 11, version 22H2](validations/fips-140-windows11#windows-11-version-22h2)
- [Windows 11, version 21H2](validations/fips-140-windows11#windows-11-version-21h2)

#### Windows 10 releases

- [Windows 10, version 21H1 (May 2021 Update)](validations/fips-140-windows10#windows-10-version-21h1-may-2021-update)
- [Windows 10, version 20H2 (October 2020 Update)](validations/fips-140-windows10#windows-10-version-20h2-october-2020-update)
- [Windows 10, version 2004 (May 2020 Update)](validations/fips-140-windows10#windows-10-version-2004-may-2020-update)
- [Windows 10, version 1909 (November 2019 Update)](validations/fips-140-windows10#windows-10-version-1909-november-2019-update)
- [Windows 10, version 1903 (May 2019 Update)](validations/fips-140-windows10#windows-10-version-1903-may-2019-update)
- [Windows 10, version 1809 (October 2018 Update)](validations/fips-140-windows10#windows-10-version-1809-october-2018-update)
- [Windows 10, version 1803 (April 2018 Update)](validations/fips-140-windows10#windows-10-version-1803-april-2018-update)
- [Windows 10, version 1709 (Fall Creators Update)](validations/fips-140-windows10#windows-10-version-1709-fall-creators-update)
- [Windows 10, version 1703 (Creators Update)](validations/fips-140-windows10#windows-10-version-1703-creators-update)
- [Windows 10, version 1607 (Anniversary Update)](validations/fips-140-windows10#windows-10-version-1607-anniversary-update)
- [Windows 10, version 1511 (November Update)](validations/fips-140-windows10#windows-10-version-1511-november-update)
- [Windows 10, version 1507](validations/fips-140-windows10#windows-10-version-1507)

#### Previous Windows releases

- [Windows 8.1](validations/fips-140-windows-previous#windows-81)
- [Windows 8](validations/fips-140-windows-previous#windows-8)
- [Windows 7](validations/fips-140-windows-previous#windows-7)
- [Windows Vista SP1](validations/fips-140-windows-previous#windows-vista-sp1)
- [Windows Vista](validations/fips-140-windows-previous#windows-vista)
- [Windows XP SP3](validations/fips-140-windows-previous#windows-xp-sp3)
- [Windows XP SP2](validations/fips-140-windows-previous#windows-xp-sp2)
- [Windows XP SP1](validations/fips-140-windows-previous#windows-xp-sp1)
- [Windows XP](validations/fips-140-windows-previous#windows-xp)
- [Windows 2000 SP3](validations/fips-140-windows-previous#windows-2000-sp3)
- [Windows 2000 SP2](validations/fips-140-windows-previous#windows-2000-sp2)
- [Windows 2000 SP1](validations/fips-140-windows-previous#windows-2000-sp1)
- [Windows 2000](validations/fips-140-windows-previous#windows-2000)
- [Windows 95 and Windows 98](validations/fips-140-windows-previous#windows-95-and-windows-98)
- [Windows NT 4.0](validations/fips-140-windows-previous#windows-nt-40)

#### Related products

- [Windows Embedded Compact 7 and Windows Embedded Compact 8](validations/fips-140-other-products#windows-embedded-compact-7-and-windows-embedded-compact-8)
- [Windows CE 6.0 and Windows Embedded Compact 7](validations/fips-140-other-products#windows-ce-60-and-windows-embedded-compact-7)
- [Outlook Cryptographic Provider](validations/fips-140-other-products#outlook-cryptographic-provider)

## Windows Server operating systems and cryptographic modules

The Windows Server releases listed below include cryptographic modules that have completed FIPS 140 validation. Click on the release for details, including the CMVP certificate, Security Policy document, and algorithm scope for each module. When the CMVP certificate validation label includes the note *When operated in FIPS mode*, specific configuration and security rules outlined in the Security Policy must be followed.

#### Windows Server 2022, 2019, and 2016 releases

- [Windows Server 2022](validations/fips-140-windows-server-2022#windows-server-2022)
- [Windows Server 2019](validations/fips-140-windows-server-2019#windows-server-2019)
- [Windows Server 2016](validations/fips-140-windows-server-2016#windows-server-2016)

#### Windows Server semi-annual releases

- [Windows Server, version 20H2](validations/fips-140-windows-server-semi-annual#windows-server-version-20h2)
- [Windows Server, version 2004](validations/fips-140-windows-server-semi-annual#windows-server-version-2004)
- [Windows Server, version 1909](validations/fips-140-windows-server-semi-annual#windows-server-version-1909)
- [Windows Server, version 1903](validations/fips-140-windows-server-semi-annual#windows-server-version-1903)
- [Windows Server, version 1809](validations/fips-140-windows-server-semi-annual#windows-server-version-1809)
- [Windows Server, version 1803](validations/fips-140-windows-server-semi-annual#windows-server-version-1803)
- [Windows Server, version 1709](validations/fips-140-windows-server-semi-annual#windows-server-version-1709)

#### Previous Windows Server releases

- [Windows Server 2012 R2](validations/fips-140-windows-server-previous#windows-server-2012-r2)
- [Windows Server 2012](validations/fips-140-windows-server-previous#windows-server-2012)
- [Windows Server 2008 R2](validations/fips-140-windows-server-previous#windows-server-2008-r2)
- [Windows Server 2008](validations/fips-140-windows-server-previous#windows-server-2008)
- [Windows Server 2003 SP2](validations/fips-140-windows-server-previous#windows-server-2003-sp2)
- [Windows Server 2003 SP1](validations/fips-140-windows-server-previous#windows-server-2003-sp1)
- [Windows Server 2003](validations/fips-140-windows-server-previous#windows-server-2003)

## Use Windows in a FIPS approved mode of operation

To use Windows and Windows Server in a FIPS 140 approved mode of operation, all the specific configuration and security rules outlined in the module Security Policy documents must be followed. To view or download the Security Policy documents for a given product release, navigate to the listing of FIPS 140 validated modules for the release in the sections above and select the links to the Security Policy documents.

Previously, IT administrators had to configure a FIPS policy to enable the cryptographic algorithm known answer self-tests required by FIPS 140. Starting with the April 2024 quality updates ([KB5036893](https://support.microsoft.com/help/5036893) and [KB5036909](https://support.microsoft.com/help/5036909)), the Cryptographic Primitives Library (bcryptprimitives.dll) and Kernel Mode Cryptographic Primitives Library (CNG.sys) modules of Windows 11, Windows Server 2022, and later Windows operating systems automatically run the self-tests before these modules use a cryptographic algorithm. Configuring the legacy FIPS policy is no longer needed unless the BitLocker scenario described in BitLocker and the FIPS policy is still in use.

### BitLocker and the FIPS policy

If the BitLocker PIN or password protectors are used for data drive protection, they read the legacy FIPS policy to control what cryptographic algorithms are used to construct the protectors. If neither protector is used in your BitLocker setup, no additional configuration is required to operate Windows in a FIPS 140 approved mode, and you can skip the remaining guidance in this section. Otherwise, review the considerations below to determine whether you should configure the legacy FIPS policy.

When the legacy FIPS policy is not enabled, BitLocker uses SHA2-256 to generate a key based on the PIN, which is currently not a FIPS-approved way to derive a key from a password. When the legacy FIPS policy is enabled, BitLocker uses PBKDF2 to derive the PIN protector, which is a FIPS-approved key derivation function. Because the legacy FIPS policy affects BitLocker key derivation, you should configure the policy before creating the PIN protector to operate in a FIPS approved mode.

BitLocker password protectors are always generated using the iterative SHA2-256 password-stretching algorithm. Password-protected removable drives are mounted read-only when the legacy FIPS policy is enabled.

Administrators can use MDM or Group Policy to enable the legacy FIPS policy. For MDM, set [AllowFipsAlgorithmPolicy](/en-us/windows/client-management/mdm/policy-csp-cryptography#allowfipsalgorithmpolicy) to 1. For Group Policy, enable **System cryptography: Use FIPS-compliant algorithms for encryption, hashing, and signing**, located under Computer Configuration &gt; Windows Settings &gt; Security Settings &gt; Local Policies &gt; Security Options.

## Determine if a Windows service or application is FIPS 140 compliant

Microsoft validates the cryptographic modules used in Windows and other products, not individual Windows services or applications. Contact the vendor of the service or application for information on whether it calls a validated Windows cryptographic module (i.e., a module validated by the CMVP as meeting the FIPS 140 requirements and issued a certificate) in a FIPS compliant manner (i.e., by calling for FIPS 140 validated cryptography and configured according to a defined FIPS-approved mode of operation).

## FIPS 140 and the Commercial National Security Algorithm Suite

The *Commercial National Security Algorithm* (CNSA) suite is a set of cryptographic algorithms promulgated by the National Security Agency as a replacement for NSA Suite B cryptographic algorithms. Many CNSA cryptographic algorithms are also approved under the FIPS 140 standard. To determine whether a CNSA algorithm was included in the scope of CAVP validated algorithms used in a Microsoft product, navigate to the listing of FIPS 140 validated modules for the product in the sections above and reference the algorithm scope listed for each validated module. Further algorithm details are available in each module Security Policy document.

## FIPS 140 and Common Criteria certifications

FIPS 140 and *Common Criteria* are two complementary but different security standards. Whereas FIPS 140 validates cryptographic functionality, Common Criteria evaluates a broader selection of security functions in IT products. Common Criteria evaluations may rely on FIPS 140 validations to provide assurance that basic cryptographic functionality is implemented properly. For information about Microsoft's Common Criteria certification program, see [Common Criteria certifications](windows-platform-common-criteria).

## Contact

Contact fips@microsoft.com with questions or to provide feedback on this topic.
