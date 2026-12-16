---
source: https://learn.microsoft.com/defender-xdr/multitenant-identities-inventory
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kjeQYaygmQTqMRRH7QAGDl9oucA="
last_modified: Sat, 05 Dec 2026 09:24:00 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/multitenant-identities-inventory
sha256: ff7629775d6dd50713c72a1a4c50128b884d8061db5f7aaf4fe4556d7fbd68b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Multitenant identities - Microsoft Defender XDR

The **Identities** page in multitenant management enables you to quickly manage tenants and identities.

## Identity inventory

The Identity inventory page lists all the identities in each tenant that you have access to. The page is like the [Defender for Identity inventory](/en-us/defender-for-identity/identity-inventory) with the addition of the **Tenant name** column and filter.

You can navigate to the identity inventory page by selecting **Assets &gt; Identities** in Microsoft Defender XDR's navigation menu.

[![Screenshot of inventory.](media/multitenant-identities-inventory/screenshot-of-inventory.png)](media/multitenant-identities-inventory/screenshot-of-inventory.png#lightbox)

At the top of the page, the following identities counts are available for all tenants:

**Total**: The total number of identities.

**Critical:** The number of your critical assets.

**Disabled:** The number of all disabled identities in your organization.

**Services:** The number of all service accounts both on-premises and cloud.

You can use this information to help you prioritize identities for security posture improvements.

Highly privileged identities card helps you investigate in Advanced hunting all sensitive accounts in your organization, including Microsoft Entra ID security administrators and Global admin users.

There are several options you can choose from to customize the identities list view. On the top navigation you can:

- Add or remove columns.
- Apply filters.
- Search for an identity by name or full UPN, SID, and Object ID.
- Export the list to a CSV file.
- Copy list link with the included filters configured.

Note

When exporting the identities list to a CSV file, a maximum of 5,000 identities are displayed.

To view full identity details, select a specific identity from the list. Tenant ID and Tenant name are available in the identity side panel and page:

![Screenshot of tenant details on identity.](media/multitenant-identities-inventory/screenshot-of-tenant-details-on-identity.png)
