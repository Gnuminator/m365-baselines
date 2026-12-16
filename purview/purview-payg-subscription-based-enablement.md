---
source: https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ddQL2Xf7rQOEBW+zzxsyzgFUTRY="
last_modified: Wed, 09 Dec 2026 00:40:16 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/purview-payg-subscription-based-enablement
sha256: 1e854b5b68771900866ff81b61b3d60975641fe61fa63ad7184680f1a79be0a7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable Microsoft Purview pay-as-you-go features via subscription

Applies to:

- Organizations that aren't current Azure Purview customers using the classic data governance pricing model customers.

In this procedure, you enable the Microsoft Purview pay-as-you-go features by associating your Microsoft 365 tenant with an Azure subscription for billing purposes.

If you aren't familiar with the pay-as-you-go model see, [Learn about Microsoft Purview billing models](purview-billing-models#learn-about-microsoft-purview-billing-models).

This featue is in preview.

## Prerequisites for pay-as-you-go

To enable pay-as-you go, you must have:

- An Azure subscription in the same tenant as Microsoft Purview.
- An Azure resource group in that subscription.
- Either of the following service plan
    - MIP\_S\_Exchange
    - EXCHANGE\_S\_FOUNDATION

If you already have these resources, you can use them with Microsoft Purview.

If you don't already have these resources, see:

- [Create your initial Azure subscriptions](/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/initial-subscriptions)
- [Manage Azure resource groups by using the Azure portal](/en-us/azure/azure-resource-manager/management/manage-resource-groups-portal).

### Roles and permissions to consent to the new pricing structure

Only an account in the Global Administrator role can enable the pay-as-you-go model

## Subscription based

The enablement flow requires you to associate your Microsoft Purview tenant to an Azure subscription. All consumption and billing information is available in the [Azure portal](https://portal.azure.com) under **Cost Management + Billing**.

You can use an existing Azure subscription and resource group or create a new one. The Azure subscription must be active to bill against before you can enable the pay-as-you-go billing model.

1. Open the [Microsoft Purview portal](https://purview.microsoft.com) and select the rocket icon on the top right in the header pane, near the **Settings** icon.
2. Select **Get Started** in the ribbon menu to start the process. This can also be done from **Settings** &gt; **Account details**.
3. Select your active Azure subscription from the list. If you don't have an active Azure subscription, you must create a new one before you can proceed. See [Create your initial Azure subscriptions](/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/initial-subscriptions).
4. Select the resource group. If you don't have a **Resouce group** in your Azure tenant, you must create a new one before you can proceed. See - [Manage Azure resource groups by using the Azure portal](/en-us/azure/azure-resource-manager/management/manage-resource-groups-portal). The billing resource is created under the resource group. This is where the pay-as-you-go version of Microsoft Purview is hosted in the Azure portal.

The *Country/Region* value is fixed for the tenant.

Upon completion, it can take a few hours for changes to complete. When completed, you can use pay-as-you-go features to protect your non-Microsoft 365 assets on the **Solutions** page.
