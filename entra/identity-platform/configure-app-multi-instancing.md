---
source: https://learn.microsoft.com/entra/identity-platform/configure-app-multi-instancing
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "1MR1gKQHov2XKhWg364Ly6ZKxbI="
last_modified: Sat, 05 Dec 2026 09:51:43 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity-platform/configure-app-multi-instancing
sha256: a817b46534e299b2826ba8fb7e92048e6593aff1558a7d819575c5b8afced8f2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure app multi-instancing - Microsoft identity platform

App multi-instancing refers to the need for the configuration of multiple instances of the same application within a tenant. For example, the organization has multiple accounts, each of which needs a separate service principal to handle instance-specific claims mapping and roles assignment. Or the customer has multiple instances of an application, which doesn't need special claims mapping, but does need separate service principals for separate signing keys.

## Sign-in approaches

A user can sign-in to an application one of the following ways:

- Through the application directly, which is known as service provider (SP) initiated single sign-on (SSO).
- Go directly to the identity provider (IDP), known as IDP initiated SSO.

Depending on which approach is used within your organization, follow the appropriate instructions described in this article.

## SP initiated SSO

In the SAML request of SP initiated SSO, the `issuer` specified is usually the app ID URI. Utilizing App ID URI doesn't allow the customer to distinguish which instance of an application is being targeted when using SP initiated SSO.

### Configure SP initiated SSO

Update the SAML single sign-on service URL configured within the service provider for each instance to include the service principal guid as part of the URL. For example, the general SSO sign-in URL for SAML is `https://login.microsoftonline.com/<tenantid>/saml2`, the URL can be updated to target a specific service principal, such as `https://login.microsoftonline.com/<tenantid>/saml2/<issuer>`.

Only service principal identifiers in GUID format are accepted for the issuer value. The service principal identifiers override the issuer in the SAML request and response, and the rest of the flow is completed as usual. There's one exception: if the application requires the request to be signed, the request is rejected even if the signature was valid. The rejection is done to avoid any security risks with functionally overriding values in a signed request.

## IDP initiated SSO

The IDP initiated SSO feature exposes the following settings for each application:

- An **audience override** option exposed for configuration by using claims mapping or the portal. The intended use case is applications that require the same audience for multiple instances. This setting is ignored if no custom signing key is configured for the application.
- An **issuer with application id** flag to indicate the issuer should be unique for each application instead of unique for each tenant. This setting is ignored if no custom signing key is configured for the application.

### Configure IDP initiated SSO

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../identity/role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps**.
3. Open any SSO enabled enterprise app and navigate to the SAML single sign-on blade.
4. Select **Edit** on the **User Attributes & Claims** panel.
5. Select **Edit** to open the advanced options blade.
6. Configure both options according to your preferences and then select **Save**.
