---
source: https://learn.microsoft.com/purview/legacy/classic-how-to-manage-quotas
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "+bTzuojcKfIEMtu8PEGRYi7+tCE="
last_modified: Wed, 09 Dec 2026 04:52:08 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/legacy/classic-how-to-manage-quotas
sha256: 5ff1c4ed2ed005216a3324e199a8ab80155e140cd19bd0167af9ff9f0b0266e1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage resources and quotas for classic data governance - Microsoft Purview

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Note

Microsoft Purview Data Catalog (classic), Data Health Insights (classic), and Purview Workflow (classic) are no longer taking on new customers and these services, previously Azure Purview, are now in customer support mode.

This article highlights the limits that currently exist in the classic Microsoft Purview Data Governance service. These limits are also known as quotas.

Note

These are limits for the [classic data governance experience](../governance-solutions-overview).

## Classic Microsoft Purview Data Governance limits

| **Resource** | **Default limit** | **Maximum limit** |
| --- | --- | --- |
| Microsoft Purview accounts per region, per tenant (all subscriptions combined) | 3\* ([dependent](../data-governance-purview-portal-faq#can-i-create-new-microsoft-purview-accounts-in-my-subscription-)) | Contact Support |
| Data Map throughput There's no default limit on the Data Map metadata storage | 10 capacity units 250 operations per second | 100 capacity units 2,500 operations per second |
| vCores available for scanning, per account\*\* | 160 | 160 |
| Concurrent scans per Purview account. The limit is based on the type of data sources scanned\* | 5 | 10 |
| Maximum time that a scan can run for | 7 days | 7 days |
| Size of assets per account | 100M physical assets | Contact support |
| Maximum size of an asset in a catalog | 2 MB | 2 MB |
| Maximum length of an asset name and classification name | 4 KB | 4 KB |
| Maximum length of asset property name and value | 32 KB | 32 KB |
| Maximum length of classification attribute name and value | 32 KB | 32 KB |
| Maximum number of glossary terms, per glossary | 100K | 100K |
| Maximum number of self-service policies, per account | 3K | 3K |
| Maximum number of collections | 256 | 256 |
| Maximum ingestion of child objects and contacts | Doesn't apply | 20,000 entities |

\* Accounts limit is dependent on your organization. [For full information, see the FAQ.](../data-governance-purview-portal-faq#can-i-create-new-microsoft-purview-accounts-in-my-subscription-)

\*\* Self-hosted integration runtime scenarios aren't included in the limits defined in the above table.

^ Increasing the Data Map throughput limit also increases the minimum number of capacity units with no usage. TO increase Data Map throughput, you can request a capacity until upgrade. See [Data Map throughput](../data-map) for more info about Data Map in general.

## Request quota increase

Use the following steps to create a new support request from the Azure portal to increase quota for Microsoft Purview. You can create a quota request for Microsoft Purview accounts in a subscription or tenant ([dependent on your organization](../data-governance-purview-portal-faq#can-i-create-new-microsoft-purview-accounts-in-my-subscription-)), and the Data Map throughput (capacity units) of a specific account.

Caution

Once you have upgraded your Data Map throughput, you can't downgrade.

1. On the [Azure portal](https://portal.azure.com) menu, select **Help + support**.

    ![Screenshot showing how to navigate to help and support](../media/how-to-manage-quotas/help-plus-support.png)
2. In **Help + support**, select **New support request**.

    ![Screenshot showing how to create new support request](../media/how-to-manage-quotas/create-new-support-request.png)
3. For **Issue type**, select **Service and subscription limits (quotas)**.
4. For **Subscription**, select the subscription whose quota you want to increase.
5. For **Quota type**, select Microsoft Purview. Then select **Next**.

    ![Screenshot showing how to enter support information](../media/how-to-manage-quotas/enter-support-details.png)
6. In the **Details** window, select **Enter details** to enter additional information.
7. Choose your **Quota type**, scope (either location or account) and what you wish the new limit to be

    ![Screenshot showing how to enter quota amount for Microsoft Purview accounts per subscription](../media/how-to-manage-quotas/enter-quota-amount.png)
8. Enter the rest of the required support information. Review and create the support request
