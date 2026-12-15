---
source: https://learn.microsoft.com/compliance/anz/e8-mfa
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tpP+CXiUuBGOXlw4I+e+dEErqXM="
last_modified: Fri, 04 Dec 2026 11:29:39 GMT
learn_updated_at: 2026-05-19T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-mfa
sha256: 7bd79b4cc6ec572a43208a595d5b0e64ba6297c23a40af596ab99b2df70cd10f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Essential Eight multifactor authentication - Essential Eight

This article details methods for achieving the Australian Cyber Security Centre (ACSC) Essential Eight Maturity Model for multifactor authentication using the Microsoft identity platform.

## Why pursue the ACSC Essential Eight multifactor authentication guidelines?

MFA is one of the most effective controls an organization can implement to prevent an adversary from gaining access to a device or network and accessing sensitive information. When implemented correctly, MFA can make it more difficult for an adversary to steal legitimate credentials to undertake further malicious activities on a network. Due to its effectiveness, MFA is one of the Essential Eight from the ACSC’s Strategies to Mitigate Cyber Security Incidents [Strategies to Mitigate Cyber Security Incidents](https://www.cyber.gov.au/acsc/view-all-content/strategies-to-mitigate-cyber-security-incidents).

Adversaries frequently attempt to steal legitimate user or administrative credentials when they compromise a network. These credentials allow them to easily propagate on a network and conduct malicious activities without other exploits, reducing the likelihood of detection. Adversaries also try to gain credentials for remote access solutions, including Virtual Private Networks (VPNs), as these accesses can further mask their activities and reduce the likelihood of being detected.

When MFA is implemented correctly, it's more difficult for an adversary to steal a complete set of credentials. Multifactor authentication requires the user to prove they have physical access to a second factor. Something that either they have (a physical token, smartcard, phone, or software certificate) or are (biometrics such as a fingerprint or iris scan).

## Authentication basics

The ACSC Essential Eight Maturity Model for multifactor authentication is based on the National Institute of Standards and Technology (NIST) Special Publication 800-63 B *Digital Identity Guidelines: Authentication and Lifecycle Management* publication.

The following articles explain the concepts of multifactor authentication and how the NIST authenticator types map to Microsoft Entra authentication methods.

- [NIST authentication basics](/en-us/azure/active-directory/standards/nist-authentication-basics)
- [NIST authenticator types and aligned Microsoft Entra authentication methods](/en-us/azure/active-directory/standards/nist-authenticator-types)

## Authenticator types

The ACSC addresses authenticator types in the [Essential Eight Maturity Model FAQ common implementation questions regarding multifactor authentication (MFA)](https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication).

- Windows Hello for Business uses biometrics (something users are) or a PIN (something users know). To unlock a key or certificate that is tied to a device’s Trusted Platform Module (something users have). To learn more, see [Windows Hello for Business Overview](/en-us/windows/security/identity-protection/hello-for-business/hello-overview).

Additional references regarding MFA by ACSC are the [Essential Eight Maturity Model FAQ](https://aka.ms/acsc-essential8-mfa-faq) to refer to Section 5.1.1 – 5.1.9 in the NIST SP800-63 B *Digital Identity Guidelines: Authentication and Lifecycle Management* publication. These sections provide further information on the authenticator types. These types can be used for something users know, something users have, and something users are, that can be unlocked with something users know or are. The ACSC has further advice at [Implementing multifactor authentication](https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication).

## Phishing resistance

All Microsoft Entra authentication methods that meet maturity levels 2 and 3 use cryptographic authenticators that bind the authenticator output to the specific session being authenticated. They do this binding by using a private key controlled by the claimant for which the public key is known to the verifier. This satisfies the phishing resistance requirements for maturity levels 2 and 3.

According to the NIST, authenticators that involve the manual entry of an authenticator output, such as out-of-band and OTP (one-time pin) authenticators, SHALL NOT be considered verifier impersonation-resistant. The reason is because the manual entry doesn't bind the authenticator output to the specific session being authenticated. In a man-in-the-middle attack, an impostor verifier could replay the OTP authenticator output to the verifier and successfully authenticate.

The result is that any authenticator that doesn’t cryptographically verify that the sign in server is who it says it is, can be phished.

### Permitted authenticator types

A summary of the key authenticator types that are permitted at each maturity level.

![Comparison of authentication methods at each maturity level.](../media/e8-mfa-maturity-level-authenticator-comparison.png)

## Identity Verification

When establishing phishing-resistant passwordless credentials, identity verification is crucial to ensure that credentials are issued to the correct individual. Without proper identity verification, organizations face significant challenges in confirming the identity of remote users.

[Microsoft Entra Verified ID](/en-us/entra/verified-id/decentralized-identifier-overview) offers a [high-assurance solution](/en-us/entra/verified-id/remote-onboarding-new-employees-id-verification) for this purpose. By partnering with an [identity verification partner (IDV)](/en-us/entra/verified-id/partner-gallery), organizations can verify new users' identities using government-issued IDs. The IDV then issues a Verified ID, which the user presents to the organization to establish trust.

To enhance this process, [Face Check with Microsoft Entra Verified ID](/en-us/entra/verified-id/using-facecheck) can be utilized. This adds a facial matching layer, ensuring that the trusted user is presenting the Verified ID in real-time, providing an additional level of security.
