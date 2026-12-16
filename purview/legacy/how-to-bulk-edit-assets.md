---
source: https://learn.microsoft.com/purview/legacy/how-to-bulk-edit-assets
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "REqupZBt4wiUmFZV4ePJKtHeazY="
last_modified: Wed, 09 Dec 2026 06:50:07 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/legacy/how-to-bulk-edit-assets
sha256: 4abd35e7e14ca23dbbf5907b06ac1e7a27b9abf48fd3c98de23da0ad30e4c294
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to bulk edit assets

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Note

Microsoft Purview Data Catalog (classic), Data Health Insights (classic), and Purview Workflow (classic) are no longer taking on new customers and these services, previously Azure Purview, are now in customer support mode.

This article describes how you can update assets in bulk to add glossary terms, classifications, owners, and experts on multiple assets at once.

Note

Bulk editing as described here is for data assets. Other assets like classifications and glossary terms can't be added to the bulk edit list.

## Select assets to bulk edit

1. Use Microsoft Purview search or browse to discover assets you wish to edit.
2. In the search results, each data asset has a checkbox you can select to add the asset to the selection list.

    ![Screenshot of the bulk edit checkbox.](../media/how-to-bulk-edit-assets/asset-checkbox.png)
3. You can also add an asset to the bulk edit list from the asset detail page. Select **Select for bulk edit** to add the asset to the bulk edit list.

    ![Screenshot of the asset page with the bulk edit box highlighted.](../media/how-to-bulk-edit-assets/asset-list.png)
4. Select the checkbox to add it to the bulk edit list. You can see the selected assets by selecting the **View selected** button.

    ![Screenshot of the asset list with the View Selected button highlighted.](../media/how-to-bulk-edit-assets/selected-list.png)

## Bulk edit assets

1. When all assets have been chosen, select **View selected** to pull up the selected assets.

    ![Screenshot of the view.](../media/how-to-bulk-edit-assets/view-list.png)
2. Review the list and select **Deselect** if you want to remove any assets from the list.

    ![Screenshot with the Deselect button highlighted.](../media/how-to-bulk-edit-assets/remove-list.png)
3. Select **Bulk edit** to add, remove, or replace an annotation for all the selected assets. You can edit the glossary terms, classifications, owners, or experts of an asset.

    ![Screenshot with the bulk edit button highlighted.](../media/how-to-bulk-edit-assets/bulk-edit.png)
4. For each attribute selected, you can choose which edit operation to apply

    1. **Add** will append a new annotation to the selected data assets.
    2. **Replace with** will replace all of the annotations for the selected data assets with the annotation selected.
    3. **Remove** will remove all annotations for selected data assets.

    You can edit multiple assets at once by selecting **Select a new attribute**.

    ![Screenshot of the add.](../media/how-to-bulk-edit-assets/add-list.png)
5. When you have made all your updates, select **Apply**.
6. Once complete, close the bulk edit blade by selecting **Close** or **Remove all and close**. Close won't remove the selected assets whereas remove all and close will remove all the selected assets. ![Screenshot of the close.](../media/how-to-bulk-edit-assets/close-list.png)

Important

In the UI you can currently only select up to 25 assets. The **View Selected** box will be visible only if there is at least one asset selected.
