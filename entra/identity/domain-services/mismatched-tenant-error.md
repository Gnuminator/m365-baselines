---
source: https://learn.microsoft.com/entra/identity/domain-services/mismatched-tenant-error
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "389VALaE3T1bYrfY3aNZibEERmc="
last_modified: Sat, 05 Dec 2026 09:53:31 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/domain-services/mismatched-tenant-error
sha256: 281d548bb41c07a728dd326acc5ca1eb9010f7d4b297d80579a22c3fc4f56c5f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Fix mismatched directory errors in Microsoft Entra Domain Services - Microsoft Entra ID

If a Microsoft Entra Domain Services managed domain shows a mismatched tenant error, you can't administer the managed domain until resolved. This error occurs if the underlying Azure virtual network is moved to a different Microsoft Entra directory.

This article explains why the error occurs and how to resolve it.

## What causes this error?

A mismatched directory error happens when a Domain Services managed domain and virtual network belong to two different Microsoft Entra tenants. For example, you may have a managed domain called *aaddscontoso.com* that runs in Contoso's Microsoft Entra tenant. However, the Azure virtual network for managed domain is part of the Fabrikam Microsoft Entra tenant.

Azure role-based access control (Azure RBAC) is used to limit access to resources. When you enable Domain Services in a Microsoft Entra tenant, credential hashes are synchronized to the managed domain. This operation requires you to be a tenant admin for the Microsoft Entra directory, and access to the credentials must be controlled.

To deploy resources to an Azure virtual network and control traffic, you must have administrative privileges on the virtual network in which you deploy the managed domain.

For Azure RBAC to work consistently and secure access to all the resources Domain Services uses, the managed domain and the virtual network must belong to the same Microsoft Entra tenant.

The following rules apply for deployments:

- A Microsoft Entra directory may have multiple Azure subscriptions.
- An Azure subscription may have multiple resources such as virtual networks.
- A single managed domain is enabled for a Microsoft Entra directory.
- A managed domain can be enabled on a virtual network belonging to any of the Azure subscriptions within the same Microsoft Entra tenant.

### Valid configuration

In the following example deployment scenario, the Contoso managed domain is enabled in the Contoso Microsoft Entra tenant. The managed domain is deployed in a virtual network that belongs to an Azure subscription owned by the Contoso Microsoft Entra tenant.

Both the managed domain and the virtual network belong to the same Microsoft Entra tenant. This example configuration is valid and fully supported.

![Valid Domain Services tenant configuration with the managed domain and virtual network part of the same Microsoft Entra tenant](media/getting-started/valid-tenant-config.png)

### Mismatched tenant configuration

In this example deployment scenario, the Contoso managed domain is enabled in the Contoso Microsoft Entra tenant. However, the managed domain is deployed in a virtual network that belongs to an Azure subscription owned by the Fabrikam Microsoft Entra tenant.

The managed domain and the virtual network belong to two different Microsoft Entra tenants. This example configuration is a mismatched tenant and isn't supported. The virtual network must be moved to the same Microsoft Entra tenant as the managed domain.

![Mismatched tenant configuration](media/getting-started/mismatched-tenant-config.png)

## Resolve mismatched tenant error

The following two options resolve the mismatched directory error:

- First, [delete the managed domain](delete-aadds) from your existing Microsoft Entra directory. Then, [create a replacement managed domain](tutorial-create-instance) in the same Microsoft Entra directory as the virtual network you wish to use. When ready, join all machines previously joined to the deleted domain to the recreated managed domain.
- [Move the Azure subscription](/en-us/azure/cost-management-billing/manage/billing-subscription-transfer) containing the virtual network to the same Microsoft Entra directory as the managed domain.
