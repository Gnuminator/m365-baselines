---
source: https://learn.microsoft.com/entra/identity/authentication
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wL8nHjI5iV5cgQ4AWKJLM8yXLtQ="
last_modified: Sat, 05 Dec 2026 09:52:48 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/
sha256: 76fb707e8882adccb9769192215da3ac5c0c1a6edefd2c007d81c30f253847c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra authentication documentation

Learn how to manage and deploy Microsoft Entra self-service password reset, multifactor authentication, custom banned password list, and smart lockout.

## Deploy phishing-resistant authentication

### Concept

- [Passkeys (FIDO2)](concept-authentication-passkeys-fido2)
- [Passkeys in Microsoft Authenticator](concept-authentication-authenticator-app)
- [Windows Hello for Business](concept-authentication-windows-hello)
- [Certificate-based authentication](concept-certificate-based-authentication)
- [Platform SSO](/en-us/intune/intune-service/configuration/platform-sso-macos)

### Deploy

- [Get started with phishing-resistant MFA](how-to-plan-prerequisites-phishing-resistant-passwordless-authentication)

### How-To Guide

- [Enable passkeys (FIDO2) for your organization](how-to-authentication-passkeys-fido2)
- [Enable certificate-based authentication](how-to-certificate-based-authentication)

## About authentication

### Overview

- [What is authentication?](overview-authentication)
- [Authentication methods in Microsoft Entra ID](overview-authentication)

## High assurance (preview)

### Overview

- [Microsoft Entra High Assurance overview](../../verified-id/high-assurance)

### Concept

- [What is Microsoft Entra account recovery?](concept-account-recovery-overview)
- [FAQs about Microsoft Entra account recovery](self-service-account-recovery)
- [Passkeys (FIDO2)](concept-authentication-passkeys-fido2)

### How-To Guide

- [Configure Microsoft Entra account recovery](how-to-account-recovery-enable)
- [How users can recover their accounts](how-to-account-recovery-for-users)
- [Configure identity verification profiles](concept-authentication-verified-id#create-and-manage-identity-verification-profiles)
- [Plan identity-verified onboarding](../../verified-id/high-assurance#deployment-sequence)
- [Require identity verification with Conditional Access](../conditional-access/policy-require-identity-verification)
- [Configure risk policies](../../id-protection/howto-identity-protection-configure-risk-policies)

## Enable Microsoft Entra multifactor authentication

### Concept

- [How Microsoft Entra multifactor authentication works](concept-mfa-howitworks)

### Tutorial

- [Enable Microsoft Entra multifactor authentication](tutorial-enable-azure-mfa)
- [Enable risk-based Microsoft Entra multifactor authentication](tutorial-risk-based-sspr-mfa)

### Deploy

- [Deployment guide for Microsoft Entra multifactor authentication](howto-mfa-getstarted)
