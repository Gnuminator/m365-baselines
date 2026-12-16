---
source: https://learn.microsoft.com/purview/legacy/concept-policies-purview-account-delete
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "YMUeXw4HdvypatNr8A/lRT16zE8="
last_modified: Wed, 09 Dec 2026 03:28:24 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/legacy/concept-policies-purview-account-delete
sha256: eedf137b48ac5102b54c1eac259dabdd0672e60cb3c0aa63a2245fdb6370d216
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Impact of deleting Microsoft Purview account on access policies

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Note

Microsoft Purview Data Catalog (classic), Data Health Insights (classic), and Purview Workflow (classic) are no longer taking on new customers and these services, previously Azure Purview, are now in customer support mode.

## Important considerations

Deleting a Microsoft Purview account that has active (that is, published) policies removes those policies. Any access to a data source or a dataset that was previously provisioned from Microsoft Purview gets revoked. This can lead to outages, that is, users or groups in your organization not able to access critical data. Review the decision to delete the Microsoft Purview account with the people in Policy Author role at root collection level before proceeding. To find out who holds that role in the Microsoft Purview account, review the section on managing role assignments in this [guide](../data-map-collections-manage-classic#add-roles-and-restrict-access-through-collections).

Before deleting the Microsoft Purview account, it's advisable that you provision access to the users in your organization that need access to datasets using an alternate mechanism or a different Purview account. Then orderly delete or unpublish any active policies

- [Deleting DevOps policies](../how-to-policies-devops-authoring-generic#delete-a-devops-policy) - You need to delete DevOps policies for them to be unpublished.
- [Unpublishing Data Owner policies](../how-to-policies -data-owner-authoring-generic#unpublish-a-policy).
- [Deleting Self-service access policies](../how-to-delete-self-service-data-access-policy) - You need to delete Self-service access policies for them to be unpublished.
