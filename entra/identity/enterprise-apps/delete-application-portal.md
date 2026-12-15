---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/delete-application-portal
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "rV4aRTEXKC/oakkdxaLjOiPAYrc="
last_modified: Sat, 05 Dec 2026 09:03:31 GMT
learn_updated_at: 2026-03-03T18:22:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/delete-application-portal
sha256: 1cc7165cefb1800c416a0608b5d78073b547bcf0c71ccfd21917e9714bdd16d7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delete an enterprise application - Microsoft Entra ID

In this article, you learn how to delete an enterprise application that was added to your Microsoft Entra tenant.

When you delete and enterprise application, it remains in a suspended state in the recycle bin for 30 days. During the 30 days, you can [Restore the application](restore-application). Deleted items are automatically hard deleted after the 30-day period. For more information on frequently asked questions about deletion and recovery of applications, see [Deleting and recovering applications FAQs](delete-recover-faq).

Important

Before deleting an enterprise application, consider whether [deactivating it](deactivate-application-portal) meets your needs. Deactivation prevents token issuance and user sign-in while preserving the application configuration, making it ideal for investigation, security incidents, or temporary suspension.

## Prerequisites

To delete an enterprise application, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
    - One of the following roles:
    - Cloud Application Administrator
    - Application Administrator
    - Owner of the service principal
- An [enterprise application added to your tenant](add-application-portal).

::: zone pivot="portal"

## Delete an enterprise application using Microsoft Entra admin center

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps | All applications**
3. Enter the name of the existing application in the search box, and then select the application from the search results. In this article, we use the **Microsoft Graph Command Line Tools** as an example.
4. In the **Manage** section of the left menu, select **Properties**.
5. At the top of the **Properties** pane, select **Delete**, and then select **Yes** to confirm you want to delete the application from your Microsoft Entra tenant.

    [![screenshot of how to delete an enterprise application.](media/delete-application-portal/delete-application.png)](media/delete-application-portal/delete-application.png#lightbox)

::: zone-end

::: zone pivot="entra-powershell"

## Delete an enterprise application using Microsoft Entra PowerShell

Make sure you're using the [Microsoft Entra PowerShell](/en-us/powershell/entra-powershell/?preserve-view=true&amp;view=entra-powershell) module.

1. Connect to Microsoft Entra PowerShell and sign in as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Get the application you want to delete by filtering by the application name, then delete the application.

    ```powershell
    Connect-Entra -Scopes 'Application.ReadWrite.All'
    Get-EntraServicePrincipal -Filter "displayName eq 'Test-app1'" | Remove-EntraServicePrincipal
    ```

::: zone-end

::: zone pivot="ms-powershell"

## Delete an enterprise application using Microsoft Graph PowerShell

1. Connect to Microsoft Graph PowerShell and sign in as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator):

    ```powershell
    Connect-MgGraph -Scopes 'Application.ReadWrite.All'
    ```
2. Get the list of enterprise applications in your tenant.

    ```powershell
    Get-MgServicePrincipal
    ```
3. Record the object ID of the enterprise app you want to delete.
4. Delete the enterprise application.

    ```powershell
    Remove-MgServicePrincipal -ServicePrincipalId 'aaaaaaaa-bbbb-cccc-1111-222222222222'
    ```

::: zone-end

::: zone pivot="ms-graph"

## Delete an enterprise application using Microsoft Graph API

To delete an enterprise application using [Graph Explorer](https://developer.microsoft.com/graph/graph-explorer), you need to sign in as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).

1. To get the list of service principals in your tenant, run the following query.

    ```http
    GET https://graph.microsoft.com/v1.0/servicePrincipals
    ```
2. Record the ID of the enterprise app you want to delete.
3. Delete the enterprise application.

    ```http
    DELETE https://graph.microsoft.com/v1.0/servicePrincipals/{servicePrincipal-id}
    ```

::: zone-end
