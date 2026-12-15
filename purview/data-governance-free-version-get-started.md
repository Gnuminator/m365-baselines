---
source: https://learn.microsoft.com/purview/data-governance-free-version-get-started
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oW4qbUicldaNVWsuVjCvq62jjZ4="
last_modified: Wed, 09 Dec 2026 06:48:58 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-governance-free-version-get-started
sha256: 2f1f53f830e43decfaa21e7ea8c248c1927432fbb23b2319dc7c6a3542f59896
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get Started with Free Version of Microsoft Purview Governance

Important

This feature is currently in preview. The [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) include additional legal terms that apply to Azure features that are in beta, in preview, or otherwise not yet released into general availability.

The free version of Microsoft Purview governance solutions provides an automatically available Microsoft Purview instance, ready for your users without setup. It allows your organization to try Microsoft Purview's basic governance capabilities and begin your governance journey. This article offers some best practices to help you quickly get started with Microsoft Purview data governance solutions, the Data Map, and the catalog.

Access to this version of Microsoft Purview depends on your organization's current relationship with Microsoft Purview; whether you're a new Microsoft Purview user, if you have existing accounts, or if you're using other services like Microsoft Fabric. For more information, see [how to access the free version of Microsoft Purview governance solutions.](data-governance-free-version#access-the-free-version-of-microsoft-purview-governance-solutions).

## How to start your governance journey

The free version of Microsoft Purview governance solutions lets you get started on your governance journey even as you begin planning. [Once your organization has access to the free version of Microsoft Purview governance solutions](data-governance-free-version#access-the-free-version-of-microsoft-purview-governance-solutions), use this guide to build your governance experience.

1. [Explore the Microsoft Purview portal](purview-portal#get-started-with-the-portal).
2. See what metadata for [supported Azure sources](data-governance-free-version#supported-data-sources) is already available in the catalog.
3. [Search](unified-catalog-data-assets-search) or [browse](unified-catalog-data-assets-search#browse-the-unified-catalog) the catalog to understand your initial assets.
4. Engage your [data owners](data-gov-live-view#data-owners), and add [data curators](data-governance-roles-permissions#tenant-level-role-groups) to manage metadata in your environment.
5. Work with your data owners and curators to [augment the metadata for existing data sources](data-gov-classic-metadata-curation). This gives your users more context and information about their data sources.
6. Add your other critical Azure resources to the data map using our [REST APIs](data-gov-api-create-assets).

    Important

    Only [data curators](data-governance-roles-permissions#tenant-level-role-groups) will be able to access any resources added to the data map using the [REST APIs](data-gov-api-create-assets). In order for other users to be able to access, [upgrade to the enterprise version of Microsoft Purview](data-governance-free-version-upgrade-to-enterprise).
7. Engage your users to discover your users to access your resources in the catalog.

## When you're ready to expand

Once you've added and curated your critical Azure resources in the Microsoft Purview portal, if you're looking for [more governance features](data-governance-free-version#whats-in-the-the-free-and-enterprise-versions), you're ready to [upgrade to the enterprise version of Microsoft Purview](data-governance-free-version-upgrade-to-enterprise).

When you upgrade, all the information you have and have added to the free version of Microsoft Purview governance solutions will be available in the enterprise version of Microsoft Purview within minutes, so you can get started using all of the enterprise features right away. Here's some steps you can take to prepare your environment for upgrade.

1. Review our [deployment best practices](deployment-best-practices#identify-objectives-and-goals) to start the right conversations in your organization.
2. Consider your [network architecture](concept-best-practices-network) for Microsoft Purview.
3. Plan your [collections architecture for your data map](data-gov-best-practices-domains-collections).
4. [Upgrade to the enterprise version of Microsoft Purview](data-governance-free-version-upgrade-to-enterprise).
5. Review the [scanning best practices](data-map-scanning-best-practices) and [classification best practices](data-gov-best-practices-classification).

Tip

If you used the [REST APIs](data-gov-api-create-assets) to add sources and assets in the free version of Microsoft Purview governance solutions that you can now scan in the enterprise version, Microsoft Purview will [normalize](data-gov-classic-asset-normalization) the newly scanned information and add it to your existing resources.
