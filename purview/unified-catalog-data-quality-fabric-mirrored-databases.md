---
source: https://learn.microsoft.com/purview/unified-catalog-data-quality-fabric-mirrored-databases
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "kbjLvSs160ev0E4EModx161FH+o="
last_modified: Wed, 09 Dec 2026 01:21:05 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/unified-catalog-data-quality-fabric-mirrored-databases
sha256: 6c1ae2112b415263ddd6f347497a4f4fc810a585f8d7c6b3fd96a5374e9983c7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data Quality for Fabric Mirrored Databases in Unified Catalog

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

This article explains how to configure data quality scans in Microsoft Purview for data assets that are mirrored from external sources into Microsoft Fabric.

Mirroring in Fabric is a low-cost, low-latency solution that replicates data from sources like Azure SQL Database, Azure Cosmos DB, and Snowflake into Fabric's OneLake. For more information, see the [Fabric mirroring documentation](/en-us/fabric/mirroring/overview).

## Configure data quality for a Fabric mirrored database

To set up data quality for a Fabric mirrored database, complete the following steps:

Note

Before you begin, make sure you have:

- A [Microsoft Fabric workspace](/en-us/fabric/get-started/create-workspaces) with mirroring enabled.
- A Lakehouse in your Fabric workspace (or permissions to create one).
- Access to [Microsoft Purview Data Map](data-map-scan-data-sources) with service principal authentication configured.

1. [Enable mirroring in your Fabric tenant](/en-us/fabric/mirroring/overview). A Power BI administrator can enable mirroring for the entire organization or for specific security groups in the Power BI admin portal. You can replicate an entire database or individual tables.
2. After enabling mirroring and initiating replication, [confirm that replication completes successfully](/en-us/fabric/mirroring/monitor).
3. [Open the SQL analytics endpoint](/en-us/fabric/data-engineering/navigate-lakehouse-explorer#access-a-lakehouses-sql-analytics-endpoint).

    [![Screenshot to navigate sql end point.](media/data-quality-self-help/go-to-sql-end-point.png)](media/data-quality-self-help/go-to-sql-end-point.png#lightbox)
4. On the **Reporting** tab, select **Automatically update semantic model**.

    [![Automatically update semantic model.](media/data-quality-self-help/update-semantic-model.png)](media/data-quality-self-help/update-semantic-model.png#lightbox)
5. Create a Lakehouse in your Fabric workspace if you don't have one created.
6. Create a Fabric shortcut from your mirrored database to the lakehouse.
7. Go to Microsoft Purview Data Map and [run a Data Map scan](data-map-scan-data-sources) on the lakehouse you created in the previous step. Use service principal authentication.

    ![Use service principal for datamap scan.](media/data-quality-self-help/datamap-servicepriciple.png)
8. When the scan is completed, [associate the discovered Lakehouse table assets with a data product](unified-catalog-data-products-create-manage#add-data-assets). Make sure to select the **Lakehouse tables** to associate to your [data product](unified-catalog-data-products-create-manage).
9. After associating the Lakehouse tables with your target data product in Unified Catalog, you can profile and measure the data quality of all mirrored tables as Lakehouse tables in Microsoft Purview.
10. In the **Data quality** area of **Health management** in Unified Catalog, [run a data quality scan](unified-catalog-data-quality-scan) or [profile your data](unified-catalog-data-quality-profiling) as usual.

Important

- Use service principal for Data Map scans, and use a managed identity for data quality scans.
- Select the mirrored database instead of individual tables.
- Update the semantic model every time when you add new table to the mirrored database.
- If your mirrored database tables aren't available in the Fabric Lakehouse, contact Fabric support.
- Data quality scanning is supported only for Lakehouse Delta, Iceberg, and Parquet file formats.
