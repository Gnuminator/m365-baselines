---
source: https://learn.microsoft.com/entra/architecture/resilience-app-development-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "FeyB1hAQHTwzQMtdRjKXckhGnzI="
last_modified: Sat, 05 Dec 2026 09:49:55 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/resilience-app-development-overview
sha256: 729e5c9ce4ada000a1bb767b0e3a5cc11e23bf2dcc1c1a3b99333ece0f38ce1a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Increase the resilience of authentication and authorization applications you develop - Microsoft Entra

The [Microsoft identity platform](../identity-platform/v2-overview) helps you build applications your users and customers can sign in to using their Microsoft identities or social accounts. The Microsoft identity platform uses token-based authentication and authorization flows to communicate with applications. Client applications acquire tokens from an identity provider (IdP), Microsoft Entra and Azure AD B2C, to authenticate users and authorize applications to call protected APIs. A service validates tokens. For more information, see [Security tokens](../identity-platform/security-tokens).

A token is valid for a length of time, and then the app must acquire a new one. Rarely, a call to retrieve a token fails due to network or infrastructure issues or an authentication service outage. The [backup authentication system](backup-authentication-system) increases authentication resilience if there's an outage. This system transparently and automatically handles authentications for supported applications and services if the primary Microsoft Entra service is unavailable or degraded.

The following articles have guidance for client and service applications for a signed in user and daemon applications. They contain best practices for using tokens and calling resources.

- [Increase the resilience of authentication and authorization in client applications you develop](resilience-client-app)
- [Increase the resilience of authentication and authorization in daemon applications you develop](resilience-daemon-app)
- [Build resilience in your identity and access management infrastructure](resilience-in-infrastructure)
- [Build resilience in your customer identity and access management with Azure AD B2C](resilience-b2c)
- [Building application support for the backup authentication system](backup-authentication-system-apps)
- [Build services that are resilient to Microsoft Entra ID OpenID Connect metadata refresh](../identity-platform/howto-build-services-resilient-to-metadata-refresh)
