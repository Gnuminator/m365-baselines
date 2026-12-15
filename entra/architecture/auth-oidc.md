---
source: https://learn.microsoft.com/entra/architecture/auth-oidc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sfyx6oyhDdgIAO9O9y1iHXconNI="
last_modified: Sat, 05 Dec 2026 09:49:45 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-oidc
sha256: 418a416daf606e704a2238e058035eac1c41214d094a51dd61f94a6d1373161d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OpenID Connect authentication with Microsoft Entra ID - Microsoft Entra

OpenID Connect (OIDC) is an authentication protocol based on the OAuth2 protocol (which is used for authorization). OIDC uses the standardized message flows from OAuth2 to provide identity services.

The design goal of OIDC is "making simple things simple and complicated things possible". OIDC lets developers authenticate their users across websites and apps without having to own and manage password files. This provides the app builder with a secure way to verify the identity of the person currently using the browser or native app that is connected to the application.

The authentication of the user must take place at an identity provider where the user's session or credentials will be checked. To do that, you need a trusted agent. Native apps usually launch the system browser for that purpose. Embedded views are considered not trusted since there's nothing to prevent the app from snooping on the user password.

In addition to authentication, the user can be asked for consent. Consent is the user's explicit permission to allow an application to access protected resources. Consent is different from authentication because consent only needs to be provided once for a resource. Consent remains valid until the user or admin manually revokes the grant.

## Use when

There is a need for user consent and for web sign in.

![Architectural diagram](media/authentication-patterns/oidc-auth.png)

## Components of system

- **User:** Requests a service from the application.
- **Trusted agent:** The component that the user interacts with. This trusted agent is usually a web browser.
- **Application:** The application, or Resource Server, is where the resource or data resides. It trusts the identity provider to securely authenticate and authorize the trusted agent.
- **Microsoft Entra ID:** The OIDC provider, also known as the identity provider, securely manages anything to do with the user's information, their access, and the trust relationships between parties in a flow. It authenticates the identity of the user, grants and revokes access to resources, and issues tokens.

## Implement OIDC with Microsoft Entra ID

- [Integrating applications with Microsoft Entra ID](../identity/saas-apps/tutorial-list)
- [Open Authorization (OAuth) 2.0 and OpenID Connect protocols on the Microsoft identity platform](../identity-platform/v2-protocols)
- [Microsoft identity platform and OpenID Connect protocol](../identity-platform/v2-protocols-oidc)
- [Web sign-in with OpenID Connect in Azure Active Directory B2C](/en-us/azure/active-directory-b2c/openid-connect)
- [Secure your application by using OpenID Connect and Microsoft Entra ID](../identity-platform/v2-protocols-oidc)
