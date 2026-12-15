---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/app-gallery-sso-requirements
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "rj6u72X8P7hqxGs4UB3+q9DPYj0="
last_modified: Mon, 07 Dec 2026 09:53:33 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/app-gallery-sso-requirements
sha256: 600186063e91b3448970ca8e24c7d4b7d98c7f7edd940803ae8fd16ef929318e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SSO requirements for Microsoft Entra App Gallery - Microsoft Entra ID

Review these requirements before you validate and publish an application that supports single sign-on (SSO) in Microsoft Entra App Gallery. For requirements that apply to every submission, see [Prerequisites to validate and publish your app](v2-howto-app-gallery-listing).

If your application also supports user provisioning, see [User provisioning requirements for Microsoft Entra App Gallery](app-gallery-user-provisioning-requirements).

## SAML SSO requirements

These requirements apply to applications that use Security Assertion Markup Language (SAML) 2.0 for SSO.

Your application must meet the following authentication requirements:

- Support the SAML 2.0 protocol in service provider-initiated mode, identity provider-initiated mode, or both. (Required)
- Validate the SAML token certificate key, certificate validity, issuer, audience, and other required user claims. (Required)
- Test your SAML integration with Microsoft Entra ID by using a non-gallery application. (Required)
- Support [SAML Single Logout](../../identity-platform/single-sign-out-saml-protocol). (Recommended)
- Retrieve the identity provider SAML federation metadata from the URL that Microsoft Entra ID provides. This approach reduces customer configuration and supports certificate rotation. For more information, see [Certificate rotation guidance](tutorial-manage-certificates-for-federated-single-sign-on#guidance-and-best-practices-for-isvs-on-rotating-certificates). (Recommended)
- Provide a user interface and APIs that customers can use to configure SSO for their application instance. (Recommended)
- Provide a way to enforce SSO for the entire tenant. You can support other authentication options or bypass mechanisms for administrators and emergency access scenarios. (Recommended)

As an independent software vendor (ISV), you must also meet these requirements:

- Publish the application as software as a service (SaaS) in the cloud or distribute it to customers for installation so that customers can own and configure it. (Required)
- Establish engineering and support contacts for App Gallery onboarding and post-onboarding support. (Required)
- Publish documentation for configuring SAML SSO. (Required)
- Meet the compliance requirements for each cloud where you plan to list the application, such as Azure Government or Microsoft Azure operated by 21Vianet. (Required)

## Multitenant OIDC SSO requirements

These requirements apply to applications that use OpenID Connect (OIDC) for SSO.

Your application must meet the following authentication requirements:

- Support OpenID Connect. Use the [OAuth 2.0 authorization code flow](../../identity-platform/v2-oauth2-auth-code-flow). Don't use the [resource owner password credentials flow](../../identity-platform/v2-oauth-ropc). Use the [device authorization grant flow](../../identity-platform/v2-oauth2-device-code) only when your scenario requires it. (Required)
- Use a [multitenant application](../../identity-platform/howto-convert-app-to-be-multi-tenant) for a cloud SaaS application. A [single-tenant application](../../identity-platform/single-and-multi-tenant-apps) is acceptable when you deploy a separate application instance for each customer by using an infrastructure as a service (IaaS) or platform as a service (PaaS) architecture. (Required)
- Use the Microsoft identity platform v2.0 endpoint for authentication. (Required)
- Request the [least-privileged Microsoft Graph permissions](/en-us/graph/permissions-overview?tabs=http#best-practices-for-using-microsoft-graph-permissions) for your scenarios. (Required when using Microsoft Graph)
- Use [delegated permissions](/en-us/security/zero-trust/develop/developer-strategy-delegated-permission) so that a user or administrator can grant consent. Avoid [application permissions](/en-us/security/zero-trust/develop/developer-strategy-application-permissions) unless your scenario requires them. (Required when using Microsoft Graph)
- Use a certificate instead of a client secret when the application uses the client credentials flow. (Required)
- For single-page applications, use the authorization code flow instead of the OAuth 2.0 implicit grant flow. For more information, see [Security concerns with implicit grant flow](../../identity-platform/v2-oauth2-implicit-grant-flow#security-concerns-with-implicit-grant-flow). (Recommended)

As an ISV, you must also meet these requirements:

- Publish the application as SaaS in the cloud or distribute it to customers for installation so that customers can own and configure it. (Required)
- Add a **Sign in with Microsoft** button to the sign-in page and follow the [application branding guidelines](../../identity-platform/howto-add-branding-in-apps). (Recommended)
- Complete publisher verification by using your Microsoft AI Cloud Partner Program ID. (Required)
- Establish engineering and support contacts for post-onboarding support. (Required)
- Publish documentation for configuring OIDC and OAuth SSO. (Required)
- Meet the compliance requirements for each cloud where you plan to list the application, such as Azure Government or Microsoft Azure operated by 21Vianet. (Required)
- Use a confidential client application. Microsoft Entra App Gallery doesn't onboard public client applications.

## Prepare customer documentation

Publish documentation that includes at least the following information:

- An introduction to your SSO functionality, including supported protocols, versions, SKUs, and identity providers.
- Licensing requirements.
- Roles required to configure SSO.
- SAML configuration steps, including expected values and service provider information.
- OIDC and OAuth permissions with business justifications.
- Testing steps for pilot users.
- Troubleshooting information, including error codes and messages.
- Support options.
