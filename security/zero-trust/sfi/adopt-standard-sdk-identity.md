---
source: https://learn.microsoft.com/security/zero-trust/sfi/adopt-standard-sdk-identity
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "QAT39FvTPPQfpGJ+kvL2uAEp8S4="
last_modified: Fri, 04 Dec 2026 08:56:27 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/sfi/adopt-standard-sdk-identity
sha256: d57c6fbab3adfd77be2e2dcaed8ea650b972f371f95444f5df79c9972aa2b9d9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Adopt standard SDKs for identity

**Pillar name: Protect identities and secrets** **Pattern name: Adopt standard SDKs for identity**

The “Adopt standard SDKs for identity” pattern is part of the protect identities and secrets pillar of the Secure Future Initiative (SFI), which focuses on hardening authentication, eliminating unmanaged credentials, enforcing Zero Trust principles, and protecting cryptographic keys. It ensures identity is verifiable, access is auditable, and secrets are defended with rigor across the digital estate.

## Context and problem

In 2023, the Storm-0558 incident exposed inconsistencies in Microsoft’s identity infrastructure: varied approaches to token validation across services created vulnerabilities to identity-based attacks, causing authentication problems for customers and giving attackers unauthorized access to protected resources like email accounts. Different teams implemented authentication logic independently, often relying on custom code or outdated libraries that created vulnerabilities.

This fragmentation created exploitable seams in enforcement—where slightly different interpretations of identity claims or token validation could allow malicious access to sensitive systems. Even minor variations in token signature handling or scope enforcement were enough to allow forged tokens to slip past security controls.

## Solution

To address this, Microsoft introduced a new objective under the Protect identities and secrets pillar of the Secure Future Initiative: adopt a single, standardized identity SDK for token validation.

This SDK consolidates identity enforcement logic into one security-hardened, well-maintained library.

**Key features include:**

- Consistent validation of token claims, scopes, signatures, and issuers
- Resilient handling of signing keys and decrypt keys metadata
- Built-in telemetry for security monitoring and audit readiness
- Support for technologies like Continuous Access Evaluation (CAE) that implement the Zero Trust principle of explicitly validating all access requests
- Secure defaults that simplify developer implementation

Microsoft’s internal token validation SDK is used across major Microsoft development platforms and is integrated with Microsoft Entra, ensuring consistency at scale.

Since rolling out this pattern, Microsoft has replaced decentralized authentication logic across services with SDK-based validation. The centralized SDK provides a uniform method for verifying identity and enforcing policy—closing dangerous inconsistencies and enabling Microsoft to respond faster to token-based threats.

By April 2025, 90% of identity tokens issued by Microsoft Entra ID for Microsoft applications were being validated using the standard SDK—up from 73% just six months earlier.

## Guidance

Organizations can adopt a similar pattern using the following actionable practices:

| **Use case** | **Recommended action** | **Resource** |
| --- | --- | --- |
| **Consistent authentication** | - Use Microsoft Authentication Library (MSAL) to simplify and standardize authentication flows across applications.<br>- For services on .NET use Microsoft.Identity.Web that wraps MSAL. | - [Learn about MSAL | Microsoft Learn](/en-us/entra/msal/overview)<br>- [Microsoft Identity Web authentication library | Microsoft Learn](/en-us/entra/msal/dotnet/microsoft-identity-web) |
| **Token management** | Adopt SDK features that securely acquire, cache, and refresh tokens, instead of building custom token handling logic. | [Acquiring and using an access token - Microsoft Authentication Library for JavaScript | Microsoft Learn](/en-us/entra/msal/javascript/browser/acquire-token) |
| **Security best practices** | Apply built-in SDK features like secure defaults, token validation, and certificate handling to reduce misconfigurations. | [Secure applications and APIs by validating claims | Microsoft Learn](/en-us/entra/identity-platform/claims-validation) |
| **Integration with the Microsoft identity platform** | Use SDKs to connect applications with Microsoft Entra ID, enabling modern authentication protocols such as OAuth 2.0 and OpenID Connect. | [Microsoft identity platform overview | Azure Docs](/en-us/entra/identity-platform/v2-overview) |

## Benefits

- Improved security posture by eliminating fragmented token validation.
- Faster incident response with centralized logging and policy enforcement.
- Reduced technical debt through managed SDK versioning and secure defaults.
- Better developer experience via simplified authentication libraries.
- Improved auditability and consistent enforcement of access policies.

## Trade-offs

- **Refactoring required:** Legacy systems had to be updated or rebuilt to use the SDK.
- **Developer training:** Teams had to learn new identity libraries and workflows.
- **Governance complexity:** Versioning and rollout of the SDK required oversight and coordination.

## Key success factors

To track success, measure the following:

- Percentage of applications using the standard SDK for token validation
- Mean time to detect and respond to token misuse
- Reduction in token-related vulnerabilities or incidents
- Number of audit exceptions tied to nonstandard identity implementations
- Developer adoption and support satisfaction with the SDK

## Summary

Token validation is a foundational control in identity security. Variations in how it's implemented across services can introduce unseen risks, delay incident response, and erode trust in security controls. By adopting a single, secure SDK for identity token validation, Microsoft closed critical gaps, standardized enforcement, and created a stronger foundation for Zero Trust operations.

**By adopting standard SDKs for identity, you can help eliminate fragmented authentication logic and strengthen the integrity of your organization’s identity security.**
