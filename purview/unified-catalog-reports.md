---
source: https://learn.microsoft.com/purview/unified-catalog-reports
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "TqBExkfz1v5f1dPtd0QdAF/DDTE="
last_modified: Wed, 09 Dec 2026 06:50:45 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/unified-catalog-reports
sha256: 2c33e16f3b0d639635cb00f22bc28019e0d258e94e02a71a7f72772d5890d880
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Health Management Reports in Unified Catalog

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Data health management reports in Microsoft Purview Unified Catalog enable your users to explore detailed information about your data health management and create customized reports for your organization.

## Report types

### Classic reports

- [Classic assets](unified-catalog-reports-classic-assets): An overview of assets by type and collection, and their curation status.
- [Classic catalog adoption](unified-catalog-reports-classic-catalog-adoption): Helps you see at a glance how the classic Microsoft Purview Data Catalog is being used.
- [Classic classifications](unified-catalog-reports-classic-classifications): An overview of assets classified and the types of classifications.
- [Classic data stewardship](unified-catalog-reports-classic-data-stewardship): Helps governance and quality focused users, like data stewards and chief data officers, understand governance health gaps like asset curation and asset ownership.
- [Classic glossary](unified-catalog-reports-classic-glossary): An overview of the health and use of glossary terms.
- [Classic sensitivity labels](unified-catalog-reports-classic-sensitivity-labels): An overview of assets that have sensitivity labels applied and the types of labels applied.

Note

Classic reports refresh weekly. You can't change the schedule. Classic reports don't have any impact to the [data governance billing model](data-governance-billing). When you consent to using Unified Catalog, the billing model starts, but classic reports have no charge.

### Data governance reports

- [Data governance (preview)](unified-catalog-reports-data-governance): Helps you understand your data estate governance and performance of data governance controls.

    - The data governance (preview) report depends on [data health controls](unified-catalog-controls). If you don't use data health controls, the report isn't refreshed. Make sure that you set up the schedule to run data health controls and refresh the health controls scores and data governance report.
- [Data quality health](unified-catalog-reports-data-quality-health): Includes assessments of various data quality dimensions, and metrics to help stakeholders understand the accuracy, completeness, consistency, reliability, and freshness of your data estate.

    - The data quality health report depends on [data health controls](unified-catalog-controls) and the [Microsoft Purview metadata self-serve analytics](unified-catalog-self-serve-analytics) model. If you don't use data health controls and don't subscribe Unified Catalog metadata, the data quality health report isn't refreshed. You either need to use data health controls or need to subscribe Unified Catalog metadata for self-serve analytics to refresh the data quality health report.
    - If you don't use the data quality feature, the data quality health report shows as blank because the report is created using data generated from data quality scans.

Note

- Data governance (preview) and Data quality health reports are part of the [data governance billing model](data-governance-billing). If you don't want to use these reports, then you need to disable **self-serve analytics metadata subscription**, and you also need to disable the **health controls refresh schedule**. For details, see [self-serve analytics and insights](unified-catalog-self-serve-analytics).
