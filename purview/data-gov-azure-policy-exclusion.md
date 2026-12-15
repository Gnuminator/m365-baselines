---
source: https://learn.microsoft.com/purview/data-gov-azure-policy-exclusion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Iog2f6JIcshpJVaJKY2Pg7doJBk="
last_modified: Wed, 09 Dec 2026 06:48:54 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-gov-azure-policy-exclusion
sha256: 0533e8009959bcf9808f2befc74dddfb58f10640933a0084c4564f4217d7e7de
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create an Azure policy exclusion for Microsoft Purview

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Many subscriptions have [Azure Policies](/en-us/azure/governance/policy/overview) in place that restrict the creation or update of some resources. This is to maintain subscription security and cleanliness. However, Microsoft Purview accounts created before December 15, 2023 (or deployed using API version previous to 2023-05-01-preview) deployed an Azure Storage account when it was created. It's managed by Azure, so you don't need to maintain it, but it's necessary for Microsoft Purview to run correctly. Existing policies could block Microsoft Purview from updating this Azure Storage account, which can cause errors during scanning.

Overall, your approach to resolving this error is going to be dependent on your organizations needs and policies, but here are a few ways you could update your policies to resolve this issue.

To maintain your policies in your subscription, but still allow the creation and updates to these managed resources, you can create an exclusion. For example, adding an exclusion for the resource group where your Microsoft Purview account is being deployed.

For steps to create an exclusion for your policies, see [these steps to add an exclusion to your policy](/en-us/azure/governance/policy/tutorials/create-and-manage#update-assignment-with-exclusion).

## Use resource selectors on a created policy

Depending on other policies deployed in your subscription, or depending on your region, you could need to add **Resource selectors** under the **Advanced** tab when assigning a policy. For example, you might need to add a resource selector for **resourceLocation** set to the region where you'll deploy your Microsoft Purview account. For more information about these conditions, see [our documentation on location conditions](/en-us/azure/active-directory/conditional-access/location-condition).

## Create an exemption

Exemptions are recommended for time-bound or specific scenarios where a resource or resource hierarchy should still be tracked and would otherwise be evaluated, but there's a specific reason it shouldn't be assessed for compliance. It would allow a temporary exception to your policy for a resource to exist for a finite amount of time.

For more information, see [the documentation for policy exemptions](/en-us/azure/governance/policy/concepts/exemption-structure#exemption-creation-and-management).
