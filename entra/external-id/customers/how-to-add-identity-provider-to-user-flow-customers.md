---
source: https://learn.microsoft.com/entra/external-id/customers/how-to-add-identity-provider-to-user-flow-customers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "t3qUNZFozK+T22P9gjuLHHV6e+I="
last_modified: Sat, 05 Dec 2026 09:14:48 GMT
learn_updated_at: 2026-09-11T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-add-identity-provider-to-user-flow-customers
sha256: 69e5ca908c7df3d5f0263828137d147cb8b7f9105a9fc18399e68824885de2e6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add an identity provider to a user flow - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../media/common/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

After you configure an external identity provider in your external tenant, you need to add it to a user flow to make it available on the sign-in page.

For steps on configuring identity providers, see:

- [Configure a custom OIDC identity provider](how-to-custom-oidc-federation-customers)
- [Add a Microsoft Entra ID tenant as an OIDC identity provider](how-to-entra-id-federation-customers)
- [Configure SAML/WS-Fed IdP federation](../direct-federation)
- [Add Google as an identity provider](how-to-google-federation-customers)
- [Add Facebook as an identity provider](how-to-facebook-federation-customers)
- [Add Apple as an identity provider](how-to-apple-federation-customers)
- [Add Microsoft account as an identity provider](how-to-microsoft-accounts-federation-customers)

## Prerequisites

- An [external tenant](how-to-create-external-tenant-portal).
- A registered application in the tenant.
- A configured identity provider (see links above).
- A [sign-up and sign-in user flow](how-to-user-flow-sign-up-sign-in-customers).

## Add the identity provider to a user flow

To add a configured identity provider to a user flow, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [External ID User Flow Administrator](../../identity/role-based-access-control/permissions-reference#external-id-user-flow-administrator).
2. Switch to your external tenant by selecting the **Settings** icon in the top menu and choosing the external tenant.
3. Browse to **Entra ID** &gt; **External Identities** &gt; **User flows**.
4. Select the user flow where you want to add the identity provider.

    ![Screenshot of the External Identities User flows page showing the user flow list.](media/how-to-add-identity-provider-to-user-flow-customers/select-user-flow.png)
5. Under **Settings**, select **Identity providers**.
6. Under **Other Identity Providers**, select the identity provider you want to add.

    ![Screenshot of the Identity providers page showing the Other Identity Providers section.](media/how-to-add-identity-provider-to-user-flow-customers/select-identity-provider.png)
7. Select **Save**.
