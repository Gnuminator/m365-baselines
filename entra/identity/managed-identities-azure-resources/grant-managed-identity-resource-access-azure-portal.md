---
source: https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/grant-managed-identity-resource-access-azure-portal
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "b0Bnrg4F9Aqvn599bsni0ZgByTk="
last_modified: Sat, 05 Dec 2026 09:54:26 GMT
learn_updated_at: 2026-02-19T18:10:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/grant-managed-identity-resource-access-azure-portal
sha256: 3258545f42b820b57c12bd703118290f70b64b8737d304ef8c85c5295632ed72
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Azure portal to grant a managed identity access to a resource - Managed identities for Azure resources

This article shows you how to use the Azure portal to give a managed identity access to an Azure resource. In this article, we use the example of an Azure virtual machine (Azure VM) managed identity accessing an Azure storage account. Once you've configured an Azure resource with a managed identity, you can then give the managed identity access to another resource, similar to any security principal.

## Prerequisites

- Be sure you've enabled managed identity on an Azure resource, such as an [Azure virtual machine](how-to-configure-managed-identities).
- If you don't already have an Azure account, [sign up for a free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn) before continuing.

## Use Azure RBAC to assign a managed identity access to another resource using the Azure portal

The steps outlined below show how you grant access to a service using Azure RBAC. Check specific service documentation on how to grant access; for example, check [Azure Data Explorer](/en-us/azure/data-explorer/data-explorer-overview) for instructions. Some Azure services are in the process of adopting Azure RBAC on the data plane.

1. Sign in to the [Azure portal](https://portal.azure.com) using an account associated with the Azure subscription for which you've configured the managed identity.
2. Navigate to the desired resource that you want to modify access control. In this example, you'll give an Azure virtual machine (VM) access to a storage account, then you can navigate to the storage account.
3. Select **Access control (IAM)**.
4. Select **Add** &gt; **Add role assignment** to open the **Add role assignment** page.
5. Select the role and managed identity. For detailed steps, see [Assign Azure roles using the Azure portal](/en-us/azure/role-based-access-control/role-assignments-portal).

    ![Screenshot that shows the page for adding a role assignment.](../../media/common/add-role-assignment-page.png)
