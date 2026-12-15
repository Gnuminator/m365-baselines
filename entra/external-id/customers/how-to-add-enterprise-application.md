---
source: https://learn.microsoft.com/entra/external-id/customers/how-to-add-enterprise-application
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xpNcrwZxd5GQoIVsQLXU2czZIZA="
last_modified: Tue, 08 Dec 2026 12:18:52 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-add-enterprise-application
sha256: b533c7462ba92f0761fb426f257c6253013ad9b77661ebc8d510731ed7855fb4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add an enterprise application - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../media/common/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

Enterprise applications are software-as-a-service (SaaS) apps that are pre-integrated with Microsoft Entra ID. These apps support access management and single sign-on (SSO). You can find these apps in the Microsoft Entra application gallery, which includes a wide range of pre-integrated SaaS applications. This article uses the application named **Microsoft Entra SAML Toolkit** as an example, but the concepts apply for most [enterprise applications in the gallery](/en-us/entra/identity/saas-apps/tutorial-list).

## Prerequisites

To add an enterprise application to your external tenant, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator).

## Add an enterprise application

To add an enterprise application to your Microsoft Entra external tenant, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **All applications**.
3. Select **New application** &gt; **Create your own application**.
4. Start typing the name of the application you want to add. If the application is already in the gallery, it appears in the list. In this article we use **Microsoft Entra SAML Toolkit** as an example.

    ![Screenshot showing how to add an enterprise application in the external tenant.](media/how-to-add-enterprise-application/add-enterprise-app.png)
5. Select the application from the list, and then select **Create**.
6. Select **Create**, you're taken to the application that you registered.
7. You should [assign owners to the application](/en-us/entra/identity/enterprise-apps/assign-app-owners?pivots=portal#assign-an-owner) as a best practice at this point.

## Clean up resources

You can keep the application in your tenant for future use, or you can [delete it](/en-us/entra/identity/enterprise-apps/delete-application-portal?pivots=portal) if you no longer need it. If you delete the application, all associated user assignments and configurations are also deleted.
