---
source: https://learn.microsoft.com/compliance/anz/e8-mfa-maturity-level-1
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2fIM0Gima3WspGMWrBXfJCMjS80="
last_modified: Sat, 05 Dec 2026 08:22:53 GMT
learn_updated_at: 2026-05-19T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-mfa-maturity-level-1
sha256: 210a50f96130431c7faed619021cecb7853b33159b7555817a0f0b1d9b158a71
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Achieve ACSC (Australian Cyber Security Center) Essential Eight MFA maturity level 1 with Microsoft Entra. - Essential Eight

## MFA Maturity Level 1 ACSC definition

- Multifactor authentication is used to authenticate **users** to their **organization’s online services** that process, store, or communicate their **organization’s sensitive data**.
- Multifactor authentication is used to authenticate **users** to **third-party online services** that process, store, or communicate their **organization’s sensitive data**.
- Multifactor authentication **(where available)** is used to authenticate **users** to **third-party online services** that process, store, or communicate their **organization’s non-sensitive data**.
- Multifactor authentication uses either: something **users have** **and** something **users know**, **or** something **users have** that is **unlocked by** something **users know or are**.

### Out of scope

The following ACSC requirements for maturity level 1 are related to customer identities and are out of scope for this guide on Microsoft Entra for workforce identities.

- Multifactor authentication is used to authenticate users to third-party online customer services that process, store, or communicate their **organization’s sensitive customer data**.
- Multifactor authentication is used to authenticate **customers** to **online customer services** that process, store, or communicate **sensitive customer data**.

## MFA Maturity Level 1 overview

![Visual illustration of the maturity level 1 ACSC requirements](../media/e8-mfa-maturity-level-1.png)

- Users include all users that have access to an organization’s data. These users can be employees, contractors, and guests from partner organizations.
- Users should be prompted for MFA regardless of the location they sign in from.
- Conditional access policies that implement MFA shouldn't have exclusions based on the location of the user. (for example, excluding MFA for users signing in from the corporate local area network).

## Permitted authenticator types

Any ISM permitted multi-factor authenticator can be used to achieve maturity level 1.

| Microsoft Entra authentication method | Authenticator type |
| --- | --- |
| **Recommended methods** |  |
| ![Yes.](../media/e8-icon-yes-small.svg) Multi-factor Software Certificate (PIN Protected) ![Yes.](../media/e8-icon-yes-small.svg) Windows Hello for Business with software Trusted Platform Module (TPM) | Multi-factor crypto software |
| ![Yes.](../media/e8-icon-yes-small.svg) Hardware protected certificate (smartcard/security key/TPM) ![Yes.](../media/e8-icon-yes-small.svg) Passkeys (device-bound) -&gt; ![Yes.](../media/e8-icon-yes-small.svg) FIDO 2 security keys -&gt; ![Yes.](../media/e8-icon-yes-small.svg) Windows Hello for Business with hardware TPM-&gt; ![Yes.](../media/e8-icon-yes-small.svg) Passkey in Microsoft Authenticator (device-bound) | Multi-factor crypto hardware |
| ![Yes.](../media/e8-icon-yes-small.svg) Microsoft Authenticator app (Passwordless) | Multi-factor out-of-band |
| **Additional methods** |  |
| Password **AND**- Microsoft Authenticator app (Push Notification) - **OR**- Phone (SMS) | Memorized secret **AND** Single-factor out-of-band |
| Password **AND**- OATH hardware tokens (preview) - **OR**- Microsoft Authenticator app (OTP) - **OR**- OATH software tokens | Memorized secret **AND** Single-factor OTP |
| Password **AND**- Single-factor software certificate - **OR**- Microsoft Entra joined with software TPM - **OR**- Microsoft Entra hybrid joined with software TPM - **OR**- Compliant mobile device | Memorized secret **AND** Single-factor crypto software |
| Password **AND**- Microsoft Entra joined with hardware TPM - **OR**- Microsoft Entra hybrid joined with hardware TPM | Memorized secret **AND** Single-factor crypto hardware |

## Microsoft Entra authentication methods **not** permitted by Maturity Level 1

- SMS Sign in
- Email OTP

## Integrate organization and third party apps with Microsoft Entra ID

To integrate organization apps your developers build, with Microsoft Entra ID, see.

- [Integrate apps your developers build](/en-us/entra/fundamentals/five-steps-to-full-application-integration#integrate-apps-your-developers-build)

To integrate third party apps with Microsoft Entra ID, see.

- [Five steps to integrate your apps with Microsoft Entra ID](/en-us/entra/fundamentals/five-steps-to-full-application-integration#integrate-apps-your-developers-build)
