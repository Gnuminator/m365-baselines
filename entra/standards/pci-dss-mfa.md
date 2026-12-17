---
source: https://learn.microsoft.com/entra/standards/pci-dss-mfa
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "iLmY8Lah3b29dAF83N7kDjNbMww="
last_modified: Mon, 07 Dec 2026 10:43:33 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/standards/pci-dss-mfa
sha256: 264cd9a274de8466b87a8c6ceb4d81c982116b2295c1c8bf248a75ddb0b9f994
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra PCI-DSS Multi-Factor Authentication guidance - Microsoft Entra

**Information Supplement: Multi-Factor Authentication v 1.0**

Use the following table of authentication methods supported by Microsoft Entra ID to meet requirements in the PCI Security Standards Council [Information Supplement, Multi-Factor Authentication v 1.0](https://listings.pcisecuritystandards.org/pdfs/Multi-Factor-Authentication-Guidance-v1.pdf).

| Method | To meet requirements | Protection | MFA element |
| --- | --- | --- | --- |
| [Passwordless phone sign in with Microsoft Authenticator](../identity/authentication/howto-authentication-passwordless-phone) | Something you have (device with a key), something you know or are (PIN or biometric)  In iOS, Authenticator Secure Element (SE) stores the key in Keychain. [Apple Platform Security, Keychain data protection](https://support.apple.com/guide/security/keychain-data-protection-secb0694df1a/web) In Android, Authenticator uses Trusted Execution Engine (TEE) by storing the key in Keystore. [Developers, Android Keystore system](https://developer.android.com/training/articles/keystore) When users authenticate using Microsoft Authenticator, Microsoft Entra ID generates a random number the user enters in the app. This action fulfills the out-of-band authentication requirement. | Customers configure device protection policies to mitigate device compromise risk. For instance, Microsoft Intune compliance policies. | Users unlock the key with the gesture, then Microsoft Entra ID validates the authentication method. |
| [Windows Hello for Business Deployment Prerequisite Overview](/en-us/windows/security/identity-protection/hello-for-business/hello-identity-verification) | Something you have (Windows device with a key), and something you know or are (PIN or biometric).  Keys are stored with device Trusted Platform Module (TPM). Customers use devices with hardware TPM 2.0 or later to meet the authentication method independence and out-of-band requirements. [Certified Authenticator Levels](https://fidoalliance.org/certification/authenticator-certification-levels/) | Configure device protection policies to mitigate device compromise risk. For instance, Microsoft Intune compliance policies. | Users unlock the key with the gesture for Windows device sign in. |
| [Enable passwordless security key sign-in, Enable FIDO2 security key method](../identity/authentication/howto-authentication-passwordless-security-key) | Something that you have (FIDO2 security key) and something you know or are (PIN or biometric).  Keys are stored with hardware cryptographic features. Customers use FIDO2 keys, at least Authentication Certification Level 2 (L2) to meet the authentication method independence and out-of-band requirement. | Procure hardware with protection against tampering and compromise. | Users unlock the key with the gesture, then Microsoft Entra ID validates the credential. |
| [Overview of Microsoft Entra certificate-based authentication](../identity/authentication/concept-certificate-based-authentication) | Something you have (smart card) and something you know (PIN).  Physical smart cards or virtual smartcards stored in TPM 2.0 or later, are a Secure Element (SE). This action meets the authentication method independence and out-of-band requirement. | Procure smart cards with protection against tampering and compromise. | Users unlock the certificate private key with the gesture, or PIN, then Microsoft Entra ID validates the credential. |
