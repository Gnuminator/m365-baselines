---
source: https://learn.microsoft.com/purview/data-map-domains
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DQjRNGVYA/Y/MGPfp1cUlMMNME0="
last_modified: Wed, 09 Dec 2026 00:36:05 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-map-domains
sha256: 83ab4badd2379f2491dc14cac4e5e8e0bb8998769bff1772e9575e719fe62c41
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Domains in Microsoft Purview Data Map

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Tip

This article covers domains in the Microsoft Purview Data Map. For governance domains in Microsoft Purview Unified Catalog, see the [governance domains article.](unified-catalog-governance-domains)

A domain is a construct that you use to distribute organizational responsibility in your instance of Purview Data Map. Domains provide structure in Data Map so that domain administrators can maintain the isolation of collections, data sources, scans, and assigned roles for access control. Previously, only collections filled this role, but we're introducing domains as top-level nodes above the rest of the hierarchy to address a few other scenarios:

- Decentralize and distribute responsibility by assigning roles at the domain level.
- Create the possibility for hard logical separations within your Data Map.
- Replace multiple accounts within a tenant to multiple domains within a single Microsoft Purview resource.

Domains also serve as the container for collections and assets.

Note

Domains are only available to Microsoft Purview accounts using [a tenant-level account](account-upgrades) (https://purview.microsoft.com).

## Default domain

Every Microsoft Purview Data Map starts with a default domain.

When an account is [upgraded to the new experience](account-upgrades#new-experience-for-existing-customers), the primary account's root collection becomes the default domain.

If you haven't [upgraded to the new experience](account-upgrades#new-experience-for-existing-customers) yet, take these points into consideration when choosing which account to elevate as your default domain:

- **Data Assets**: Choose the account with the most valuable or frequently used data assets, as this will become the default domain after the upgrade.
- **Account Usage**: Evaluate how each account is currently being used and its role within your organization. Accounts that are considered "production" would be most viable to select for this purpose.
- **Permissions and Access Controls**: Consider the existing permissions and access controls for each account, as they'll be carried over to the upgraded environment (as an isolated Domain). The permissions are applied in the new environment exactly as they are in the original environment. No more permissions are granted.

For more information about the new experience, see our guide on [governance in the new Microsoft Purview experience](account-upgrades).

## Custom domains

You can also create up to four more custom domains in your Data Map to better organize and govern your assets in Data Map. Get more information on [how to create and manage domains](data-map-domains-collections-manage#custom-domains).

## Domain level roles

Alongside [all the permissions you can assign at a collection level](data-map-collections-manage-classic#add-roles-and-restrict-access-through-collections), a new role can be assigned at the domain level to manage domains, collections, and glossaries:

- Domain admin - Can assign permissions within a domain and manage its resources.

For more information, see [how to assign permissions in collections and on a domain level](data-map-collections-manage-classic#add-roles-and-restrict-access-through-collections).

## Data Map structure

Capabilities and responsibilities are distributed between these three new levels in Data Map's structure: tenant/organization level, domain level, and collection level.

- Tenant level - Classifications, search, browse, metamodel, managed attributes, integration runtimes, lineage, workflows, insights, private endpoints.
- Domain level - Credentials, term templates, custom scan rule sets, advanced resource sets, pattern rules, policies, assets.
- Collection level - Data sources, scans, assets.

Important

Data sources and assets can't be duplicated in a tenant.

Domains don't change permissions in Microsoft Purview. Search and browse across a tenant are still managed by the level a user's assigned permissions. In Unified Catalog, a user only has access to metadata if they have [data-level access](data-gov-live-view#live-view-permissions) or [collection-level access](data-map-collections-manage-classic#add-roles-and-restrict-access-through-collections).

For more information, see [permissions for Microsoft Purview Data Map and Unified Catalog](data-governance-roles-permissions).
