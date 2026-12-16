---
source: https://learn.microsoft.com/purview/legacy/how-to-create-manage-glossary
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "LS8vmXY2pnli1cu2g17Uho8wXOc="
last_modified: Wed, 09 Dec 2026 02:38:30 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/legacy/how-to-create-manage-glossary
sha256: e25a6a847f310c84991e3f3691374856a56eea352ba93e1e4b82e941f3f019eb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and manage classic glossaries in the Microsoft Purview Data Map

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Note

Microsoft Purview Data Catalog (classic), Data Health Insights (classic), and Purview Workflow (classic) are no longer taking on new customers and these services, previously Azure Purview, are now in customer support mode.

Tip

The [new Microsoft Purview Data Catalog](../unified-catalog) has a new glossary experience. For more information, see [the glossary terms in the data catalog article.](../unified-catalog-glossary-terms-create-manage)

In the classic Microsoft Purview data governance experience, you can create multiple business glossaries to support separate glossaries for any context in your business. This article provides the steps to create and manage business glossaries in the classic Microsoft Purview Data Catalog.

## Create a new glossary

To create a classic business glossary, follow these steps:

1. Open the **Data catalog**
2. In the [classic Microsoft Purview portal](../use-microsoft-purview-governance-portal), select **Glossary**.
3. On the **Business glossary** page, select **+ New glossary**.

    ![Screenshot of the button and pane for creating a new glossary.](../media/how-to-create-manage-glossary/select-new-glossary.png)
4. Give your glossary a **Name** and a **Description**.
5. You need to select at least one **Steward**, a Microsoft Entra user or group who will manage the glossary.
6. You'll also need to select at least one **Expert**, a Microsoft Entra user or group who can be contacted for more information about the glossary.
7. You can give additional information about the stewards or experts here, and when you're finished, select **Create**.

    ![Screenshot that shows the new glossary template with all sections filled out.](../media/how-to-create-manage-glossary/create-new-glossary.png)
8. Once your new glossary is created, you'll be able to see it in the list of glossaries. You can switch between glossaries by selecting their names.

    ![Screenshot showing the business glossary page, with the new glossary highlighted and selected.](../media/how-to-create-manage-glossary/glossary-created.png)

## Manage or delete a glossary

1. To edit or delete a glossary, hover over the glossary and select the ellipsis button next to the glossary's name.

    ![Screenshot of the business glossary page, with a glossary highlighted, and the ellipsis button selected.](../media/how-to-create-manage-glossary/edit-or-delete-glossary.png)
2. If you select **Edit glossary**, you can edit the description and the steward or the expert, but at this time you can't change the glossary name. Select **Save** to save the changes.

    ![Screenshot of edit glossary page, with all values filled and the save button highlighted.](../media/how-to-create-manage-glossary/edit-glossary.png)
3. If you select **Delete glossary**, you'll be asked to confirm the deletion. All terms associated with the glossary will be deleted if you delete the glossary. Select **Delete** again to delete the glossary.

    ![Screenshot of the delete glossary window.](../media/how-to-create-manage-glossary/delete-glossary.png)
