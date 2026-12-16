---
source: https://learn.microsoft.com/purview/unified-catalog-data-quality-supported-sources-file-formats
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7BsPnPGFr/HmOdgcTH8+ijNlMs8="
last_modified: Wed, 09 Dec 2026 00:10:33 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/unified-catalog-data-quality-supported-sources-file-formats
sha256: 13a817f03f7cad8a59d0462e911e5f543643616b97666760ba6016cc46ae43d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data Quality Supported Sources and File Types in Unified Catalog

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

## Supported sources

| **Data source** | **Data profiling** | **Data quality scan** | **Virtual network support** | **Note** |
| --- | --- | --- | --- | --- |
| Azure Data Lake Storage Gen2 | Yes | Yes | Yes |  |
| Azure Databricks Unity Catalog | Yes | Yes | Yes | Views aren't supported for DQ-only tables. See [supported Unity Catalog assets](unified-catalog-data-quality-azure-databricks-unity-catalog#supported-unity-catalog-assets). |
| Azure Synapse serverless | Yes | Yes | Yes |  |
| Azure Synapse Data Warehouse | Yes | Yes | Yes |  |
| Azure SQL Database | Yes | Yes | Yes |  |
| Azure SQL Managed Instance | Yes | Yes | Yes |  |
| Azure Dedicated SQL Pool (formarly SQL DW) | Yes | Yes | No |  |
| Google BigQuery | Yes | Yes | No |  |
| Snowflake | Yes | Yes | Yes |  |
| Fabric | Yes | Yes | Yes | Lakehouse, Shortcut to other filesystem, and mirroring with other database |
| Amazon S3 | Yes | Yes | No | Supported via Fabric shortcut |
| Dataverse | Yes | Yes | No | Supported via Fabric shortcut |
| Google Cloud Storage | Yes | Yes | No | Supported via Fabric shortcut |
| Oracle | No | Yes | NA | On-premises infrastructure |
| SQL Server | No | Yes | NA | On-premises infrastructure |

## Supported file formats

| **File format** | **Data profiling** | **Data quality scan** | **vNet support** |
| --- | --- | --- | --- |
| Delta | Yes | Yes | NA |
| Parquet | Yes | Yes | NA |
| Iceberg Avro | Yes | Yes | NA |
| Iceberg Orc | Yes | Yes | NA |

## Supported resource set pattern

| **Pattern Name** | **Details** |
| --- | --- |
| SparkPartitions | All patterns ending with {SparkPartitions} are supported provided that they do not contain any other mixed non-column patterns in their folder path. |
| Column partitions | All column partition patterns for parquet, delta and iceberg datasets are supported. |

- **Example 1 (supported)**: Standard resource-set folder path: ` https://myblob.blob.core.windows.net/sample-data/name-of-folder-output/{SparkPartitions}`
- **Example 2 (supported)**: Column partitioned resource-set folder path: `https://myblob.blob.core.windows.net/my-partitioned-data/Year={Year}/Month={Month}/Day={Day}/{SparkPartitions}`
- **Example 3 (not supported)**: Mixed resource-set path: `https://myblob.blob.core.windows.net/sample-data/data{N}.parquet`

For more information on Microsoft Data Map resource sets, see [Understanding resource set](data-map-resource-sets).
