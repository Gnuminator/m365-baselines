---
source: https://learn.microsoft.com/entra/architecture/auth-sync-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2fSUGG4tueo1knXFlZZ8018nTTs="
last_modified: Sat, 05 Dec 2026 08:47:54 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-sync-overview
sha256: 0e1173c408314a8a7d25603966f8133df81f1f0a76c66fa21fbdcc009b276b9c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra authentication and synchronization protocol overview - Microsoft Entra

Microsoft Entra ID enables integration with many authentication protocols. The authentication integrations enable you to use Microsoft Entra ID and its security and management features with little or no changes to your applications that use legacy authentication methods.

## Legacy authentication protocols

The following table presents authentication Microsoft Entra integration with legacy authentication protocols and their capabilities. Select the name of an authentication protocol to see

- A detailed description
- When to use it
- Architectural diagram
- Explanation of system components
- Links for how to implement the integration

| Authentication protocol | Authentication | Authorization | Multifactor Authentication | Conditional Access |
| --- | --- | --- | --- | --- |
| [Header-based authentication](auth-header-based) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
| [LDAP authentication](auth-ldap) | ![check mark](media/authentication-patterns/check.png) |  |  |  |
| [Open Authorization (OAuth) 2.0 authentication](auth-oauth2) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
| [OIDC authentication](auth-oidc) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
| [Password-based single sign-on (SSO) authentication](auth-password-based-sso) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
| [RADIUS authentication](auth-radius) | ![check mark](media/authentication-patterns/check.png) |  | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
| [Remote Desktop Gateway services](auth-remote-desktop-gateway) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
| [Secure Shell (SSH)](auth-ssh) | ![check mark](media/authentication-patterns/check.png) |  | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
| [Security Assertion Markup Language (SAML) authentication](auth-saml) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
| [Windows Authentication - Kerberos Constrained Delegation](auth-kcd) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |
