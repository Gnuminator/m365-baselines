---
source: https://learn.microsoft.com/compliance/anz/e8-mfa-configure-conditional-access-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sVY9rfe+qRW1SgCGJ45NrWENx+0="
last_modified: Sat, 05 Dec 2026 08:22:53 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-mfa-configure-conditional-access-policies
sha256: 7e558aba4cf0cb7e4bf26317b3d22517664fea7b9fdcda064eae2d40b34800b2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Essential Eight MFA conditional access policies - Essential Eight

This article provides guidance on configuring the conditional access policy in Microsoft Entra ID to meet the requirements for a given maturity level.

Note

- Do not create any exclusions for the following MFA policies (for example, do not exclude based on location, device state).
- There is a known issue with Windows Licensing activation when MFA is required for the Windows Store for Business application. An interim workaround is to exclude this application from the conditional access policy.

To create the conditional access policy.

1. Browse to the [Microsoft Entra admin center](https://entra.microsoft.com/) &gt; **Microsoft Entra admin center**.
2. Select **Protection** &gt; **Conditional access** &gt; **Create new policy**.
3. Configure the policy for the required maturity level.
4. Set **Enable policy** to **On**, select **Create**.

## Maturity Level 1

- Name: **ACSC Essential Eight MFA – Maturity Level 1**
- Users:
    - Include: **All users**
- Cloud apps:
    - Include: **All cloud apps**
- Conditions: **None**
- Grant: **Require authentication strength**
    - Select the authentication strength defined for Maturity Level 1 that was created in [Configure Essential Eight MFA authentication strengths](e8-mfa-configure-authentication-strengths).

## Maturity Levels 2 & 3

- Name: **ACSC Essential Eight MFA – Maturity Level 2 & 3**
- Users:
    - Include: **All users**
- Cloud apps:
    - Include: **All cloud apps**
- Conditions: **None**
- Grant: **Require authentication strength**
    - Select the authentication strength defined for maturity levels 2 & 3 that was created in [Configure Essential Eight MFA authentication strengths](e8-mfa-configure-authentication-strengths).

## Microsoft recommendations

In addition to the maturity level conditional access policies, we recommend implementing the following controls.

### Require compliant or hybrid joined devices

Phishing resistance can be achieved at any of the maturity levels by limiting sign-ins to compliant or Microsoft Entra hybrid joined devices (desktop and mobile). This control is recommended for all maturity levels and must be applied to all devices owned by the organization. Where possible, this control should also be applied to bring your own device (BYOD) devices.

Follow this guide to enable requiring a compliant or Microsoft Entra hybrid joined device:

- [Conditional Access - Require compliant or hybrid joined devices](/en-us/azure/active-directory/conditional-access/howto-conditional-access-policy-compliant-device)

### Block legacy authentication

Legacy authentication protocols don't support modern authentication and are therefore vulnerable to credential theft attacks. We recommend blocking legacy authentication protocols to reduce the risk of credential theft attacks.

To block legacy authentication, follow this guide:

- [Block legacy authentication in Microsoft Entra ID with Conditional Access](/en-us/azure/active-directory/conditional-access/block-legacy-authentication)

### Protect against multifactor authentication takeover of dormant accounts

Dormant accounts that aren't registered for multifactor authentication are susceptible to multifactor authentication takeover attacks. We recommend configuring an MFA registration policy to ensure users setup multifactor authentication as part of the user onboarding flow.

Identify dormant accounts that aren't registered for multifactor authentication by regularly reviewing the multifactor authentication registration activity report. An identity governance solution such as [Microsoft Entra ID Governance](/en-us/azure/active-directory/governance/) can be used to automate the review of dormant accounts.

- [How To: Configure the Microsoft Entra multifactor authentication registration policy](/en-us/azure/active-directory/identity-protection/howto-identity-protection-configure-mfa-policy) -[Authentication Methods Activity](/en-us/azure/active-directory/authentication/howto-authentication-methods-activity)

## Microsoft Entra Security Defaults

Microsoft Entra tenants that don't have a Microsoft Entra ID P1 or P2 license can achieve the ACSC Essential Eight maturity level 1 by enabling Microsoft Entra [Security Defaults](/en-us/azure/active-directory/fundamentals/concept-fundamentals-security-defaults).

Guidance on enabling Security Defaults is available at [Providing a default level of security in Microsoft Entra ID](/en-us/azure/active-directory/fundamentals/concept-fundamentals-security-defaults).
