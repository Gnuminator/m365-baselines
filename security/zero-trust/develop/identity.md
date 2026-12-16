---
source: https://learn.microsoft.com/security/zero-trust/develop/identity
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "pZzhgiDPiQ7/Z9giMUWzyyp9ZEc="
last_modified: Fri, 04 Dec 2026 08:56:15 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/develop/identity
sha256: 6c007c7e97912dadf7ca136aa315a8e2a8f23c8797e079018553a9ecae93b4f2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Secure app identity with permissions and access

Use this guide to build applications that authenticate identities, authorize access, minimize privilege, and protect APIs and tokens by using Zero Trust principles. It's for developers, application architects, identity professionals, and platform teams that design or govern application access.

Start with the task that matches your current decision. If you're designing a new application identity, use this sequence: **register -&gt; authenticate -&gt; authorize -&gt; minimize permissions -&gt; protect APIs and tokens -&gt; validate continuously**.

## Register and authenticate applications

Establish the application's identity boundary, supported account types, and authentication method.

- [Integrate applications with Microsoft Entra ID and the Microsoft identity platform](integrate-apps-microsoft-identity-platform) to build apps that IT professionals can secure in the enterprise.
- [Register applications](app-registration) by using least privilege and assume-breach principles.
- [Choose supported identity and account types](identity-supported-account-types) for single-tenant, multitenant, and personal Microsoft account scenarios.
- [Authenticate users for Zero Trust](user-authentication) by verifying explicitly and applying least privilege.

## Choose delegated or application permissions

Choose whether the application acts on behalf of a user or uses its own identity, then design authorization and consent accordingly.

- [Acquire authorization to access resources](acquire-application-authorization-to-access-resources).
- [Develop a delegated permissions strategy](developer-strategy-delegated-permission) for applications that act on behalf of a signed-in user.
- [Develop an application permissions strategy](developer-strategy-application-permissions) for services and background processes that act without a user.
- [Request permissions that require administrative consent](permissions-require-admin-consent).
- [Apply authorization best practices](developer-strategy-authorization-best-practices).
- [Coordinate developer and administrator responsibilities](identity-developer-administrator-responsibilities) for registration, authorization, and access.

## Reduce excessive privilege and protect workload identities

Limit access to what the application needs, and use managed identities where possible.

- [Reduce overprivileged permissions and apps](overprivileged-permissions).
- [Provide application identity credentials when there's no user](identity-non-user-applications) by using managed identities for Azure resources.

## Protect APIs and tokens

Treat tokens, API permissions, and downstream calls as part of the application's security boundary.

- [Manage tokens for Zero Trust](token-management).
- [Customize tokens](zero-trust-token-customization).
- [Configure group claims and app roles in tokens](configure-tokens-group-claims-app-roles).
- [Protect APIs](protect-api) through registration, permissions, consent, and access enforcement.
- [Review an API protected by the Microsoft identity consent framework](protected-api-example).
- [Call an API from another API](api-calls-api) when the application works on behalf of a user.

## Operate and validate continuously

Reevaluate access as risk, session context, application behavior, and organizational policy change.

- [Secure applications with Continuous Access Evaluation](secure-with-cae).
- [Understand Zero Trust compliance for applications](identity-zero-trust-compliance).
- Use [Zero Trust identity and access management development best practices](identity-iam-development-best-practices) throughout the software development lifecycle.
- Apply [standards-based development methodologies](identity-standards-based-development-methodologies).
