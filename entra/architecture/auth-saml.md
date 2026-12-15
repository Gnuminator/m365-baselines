---
source: https://learn.microsoft.com/entra/architecture/auth-saml
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "71lYfKQpOZXTcQrCuq7XDrr8Yf0="
last_modified: Sat, 05 Dec 2026 08:54:03 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-saml
sha256: 39b63d8018fa7d5f3b632ee9780885b326ab959d7a5b45bc9d748dc0b37c184a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SAML authentication with Microsoft Entra ID - Microsoft Entra

Security Assertion Markup Language (SAML) is an open standard for exchanging authentication and authorization data between an identity provider (IdP) and a service provider. SAML is an XML-based markup language for security assertions, which are statements that service providers use to make access-control decisions.

The SAML specification defines three roles:

- The principal, generally a user
- The identity provider (IdP)
- The service provider (SP)

## Use when

There's a need to provide a single sign-on (SSO) experience for an enterprise SAML application.

While one of most important use cases that SAML addresses is SSO, especially by extending SSO across security domains, there are other use cases (called profiles) as well.

![architectural diagram for SAML](media/authentication-patterns/saml-auth.png)

## Components of system

- **User:** Requests a service from the application.
- **Web browser:** The component that the user interacts with.
- **Web app:** Enterprise application that supports SAML and uses Microsoft Entra ID as IdP.
- **Token:** A SAML assertion (also known as SAML tokens) that carries sets of claims made by the IdP about the principal (user). It contains authentication information, attributes, and authorization decision statements.
- **Microsoft Entra ID:** Enterprise cloud IdP that provides SSO and multifactor authentication for SAML apps. It synchronizes, maintains, and manages identity information for users while providing authentication services to relying applications.

## Implement SAML authentication with Microsoft Entra ID

- [Tutorials for integrating software as a service (SaaS) applications using Microsoft Entra ID](../identity/saas-apps/tutorial-list)
- [Configuring SAML-based single sign-on for non-gallery applications](../identity/enterprise-apps/add-application-portal)
- [How Microsoft Entra ID uses the SAML protocol](../identity-platform/saml-protocol-reference)
