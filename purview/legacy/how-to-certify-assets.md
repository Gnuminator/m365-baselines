---
source: https://learn.microsoft.com/purview/legacy/how-to-certify-assets
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "BsJOXyhHUSqdQd+1TeZyxhXrV+M="
last_modified: Wed, 09 Dec 2026 00:52:33 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/legacy/how-to-certify-assets
sha256: 824e786977b07850c9f462841ea290abc96d90f60c981b80b41ef3847a5f2974
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Asset certification in the Microsoft Purview Data Catalog

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Note

Microsoft Purview Data Catalog (classic), Data Health Insights (classic), and Purview Workflow (classic) are no longer taking on new customers and these services, previously Azure Purview, are now in customer support mode.

As a Microsoft Purview Data Catalog grows in size, it becomes important for data consumers to understand what assets they can trust. Data consumers must know if an asset meet their organization's quality standards and can be regarded as reliable. Microsoft Purview allows data stewards to manually endorse assets to indicate that they're ready to use across an organization or business unit. This article describes how data stewards can certify assets and data consumers can view certification labels.

## How to certify an asset

To certify an asset, you must be a **data curator** for the collection containing the asset. For steps to assign this role, [see our permissions documentation](../data-map-collections-manage-classic#add-roles-and-restrict-access-through-collections).

1. Navigate to the [asset details]classic-catalog-asset-details.md) of the desired asset. Select **Edit**.

    ![Edit an asset from the asset details page](../media/how-to-certify-assets/edit-asset.png)
2. Toggle the **Certified** field to **Yes**.

    ![Toggle an asset to be certified](../media/how-to-certify-assets/toggle-certification-on.png)
3. Save your changes. The asset has a "Certified" label next to the asset name.

    ![An asset with a certified label](../media/how-to-certify-assets/view-certified-asset.png)

Note

PowerBI assets can only be [certified in a PowerBI workspace](/en-us/power-bi/collaborate-share/service-endorse-content). PowerBI endorsement labels are displayed in Microsoft Purview's search and browse experiences.

### Certify assets in bulk

You can use the Microsoft Purview [bulk edit experience](../how-to-bulk-edit-assets) to certify multiple assets at once.

1. After searching or browsing the data catalog, select checkbox next to the assets you wish to certify.

    ![Select assets to bulk certify](../media/how-to-certify-assets/bulk-edit-select.png)
2. Select **View selected**.
3. Select **Bulk edit**

    ![Open the bulk edit experience](../media/how-to-certify-assets/bulk-edit-open.png)
4. Choose attribute **Certified**, operation **Replace with**, and new value **Yes**.

    ![Apply certification labels to all selected assets](../media/how-to-certify-assets/bulk-edit-certify.png)
5. Select **Apply**

All assets selected have the "Certified" label.

## Viewing certification labels in Search

When search or browsing the data catalog, you see a certification label on any asset that is certified. Certified assets boosted in search results to help data consumers discover them easily.

![Search results with certified assets](../media/how-to-certify-assets/search-certified-assets.png)
