---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/configure-linked-sign-on
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "fg5HaOUyEIdfDG4nMdqV4VkvTMo="
last_modified: Sat, 05 Dec 2026 09:53:40 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-linked-sign-on
sha256: 78d8b19b034d220c86d839bc0c321b30ab1bb1a132cb7236827414e810bc5b9b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add linked single sign-on to an application - Microsoft Entra ID

This article shows you how to configure linked-based single sign-on (SSO) for your application in Microsoft Entra ID. Linked-based SSO enables Microsoft Entra ID to provide SSO to an application that is already configured for SSO in another service. The linked option lets you configure the target location when a user selects the application in your organization's My Apps or Microsoft 365 portal.

The term 'another service' refers to an external identity provider or service that has already configured SSO for the application. Microsoft Entra ID acts as a facilitator, linking users to the application without managing the sign-on process itself.

Linked-based SSO doesn't provide sign-on functionality through Microsoft Entra ID. The option simply sets the location that users are sent when they select the application on the My Apps or Microsoft 365 portal.

Some common scenarios where linked-based SSO is valuable include:

- Add a link to a custom web application that currently uses federation, such as Active Directory Federation Services (ADFS).
- Add deep links to specific web pages that you want to appear on your user's access pages.
- Add a link to an application that doesn't require authentication. The linked option doesn't provide sign-on functionality through Microsoft Entra credentials, but you can still use some of the other features of enterprise applications. For example, you can use audit logs and add a custom logo and application name.

## Prerequisites

To configure linked-based SSO in your Microsoft Entra tenant, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn)
- One of the following roles: Cloud Application Administrator, Application Administrator, or owner of the service principal.
- An application that supports linked-based SSO.

## Configure linked-based single sign-on

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **All applications**.
3. Search for and select the application that you want to add linked SSO.
4. Select **Single sign-on** and then select **Linked**.
5. Enter the URL for the sign-in page of the application.
6. Select **Save**.
