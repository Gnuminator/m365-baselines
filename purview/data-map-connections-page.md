---
source: https://learn.microsoft.com/purview/data-map-connections-page
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uMDvnbG1F83vYTXdljWLF0VwzQw="
last_modified: Wed, 09 Dec 2026 06:49:03 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-map-connections-page
sha256: 92a8b35303cefd3ac09c74bc17527760b6783861fc999a8dd6927b996a68b638
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data map connections page

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

The **Connections** page in the Microsoft Purview Data Map is a page for creating unique connections to services to use more of Microsoft Purview Data Map's features.

This page is **not** for [registered data sources](data-map-data-sources-register-manage#register-a-new-source). Instead this page is for connections in [workflows](concept-workflow) and [protection policies](data-gov-protection-policy).

To view and manage connections, you can find the connections page by:

- In the [Microsoft Purview portal](https://purview.microsoft.com):
    1. Select the Data Map application.
    2. Select the **Source management** dropdown.
    3. Select the **Connections** page.
- In the [classic Microsoft Purview governance portal](https://web.purview.azure.com):
    1. Select the **Management** application.
    2. Under the **Security and access** list, select **Connections**.

## Use

You might use the connection page when creating connections for some [workflows](concept-workflow) or [protection policies](data-gov-protection-policy) that require you to make special connections to partner resources.

For example:

- [Connect to ServiceNow in workflows](how-to-use-servicenow-workflows#connect-to-servicenow)
- [Create a policy enforcement connection for Amazon S3](how-to-create-protection-policy-amazon-s3)

On this page, you can edit and delete your connections by hovering over a connection and either selecting the **Edit** pencil button, or the **Delete** trashcan button.
