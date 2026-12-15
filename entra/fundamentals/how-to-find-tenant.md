---
source: https://learn.microsoft.com/entra/fundamentals/how-to-find-tenant
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "cMrgeLGvfwnbsuWnPqQ/bXI489k="
last_modified: Sat, 05 Dec 2026 08:39:43 GMT
learn_updated_at: 2026-04-09T22:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/fundamentals/how-to-find-tenant
sha256: ee913c808fe7f09eb338c55058c0e07cc7bc39e6ef31a791e7e4c0bb9bc7e705
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to find your tenant ID - Microsoft Entra

## Overview

Azure subscriptions have a trust relationship with Microsoft Entra ID. Microsoft Entra ID is trusted to authenticate the subscription's users, services, and devices. Each subscription has a tenant ID associated with it, and there are a few ways you can find the tenant ID for your subscription.

## Find tenant ID through the Microsoft Entra admin center

Follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Global Reader](../identity/role-based-access-control/permissions-reference#global-reader).
2. Browse to **Entra ID** &gt; **Overview** &gt; **Properties**.

    ![Screenshot of Microsoft Entra ID - Identity Properties overview.](media/how-to-find-tenant/identity-overview-properties.png)
3. Scroll down to the **Tenant ID** section and you can find your tenant ID in the box.

## Find tenant ID through the Azure portal

Follow these steps:

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Browse to **Microsoft Entra ID** &gt; **Properties**.
3. Scroll down to the **Tenant ID** section and you can find your tenant ID in the box.

    ![Screenshot of Microsoft Entra ID - Properties - Tenant ID - Tenant ID field.](media/how-to-find-tenant/portal-tenant-id.png)

## Find tenant ID with PowerShell

To find the tenant ID with Azure PowerShell, use the cmdlet `Get-AzTenant`.

```azurepowershell
Connect-AzAccount
Get-AzTenant
```

For more information, see the [Get-AzTenant](/en-us/powershell/module/az.accounts/get-aztenant) cmdlet reference.

## Find tenant ID with CLI

Use the [Azure CLI](/en-us/cli/azure/install-azure-cli) or [Microsoft 365 CLI](https://github.com/pnp/cli-microsoft365) to find the tenant ID.

For Azure CLI, use one of the commands `az login`, `az account list`, or `az account tenant list`. All commands included below return the `tenantId` property for each of your subscriptions.

```azurecli
az login
az account list
az account tenant list
```

For more information, see [az login](/en-us/cli/azure/reference-index#az-login) command reference, [az account](/en-us/cli/azure/account) command reference, or [az account tenant](/en-us/cli/azure/account/tenant) command reference.

For Microsoft 365 CLI, use the cmdlet `tenant id` as shown in the following example:

```cli
m365 tenant id get
```
