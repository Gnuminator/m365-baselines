---
source: https://learn.microsoft.com/azure/data-explorer/get-data-storage
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "HiFkgbQYkPfMTA62A19Fy0knKxo="
last_modified: Mon, 07 Dec 2026 22:29:03 GMT
learn_updated_at: 2026-01-05T18:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/data-explorer/get-data-storage
sha256: 0d8c6cb1763912b5026f4b8ec00ca6336fb279e1d610cdeafb36e2c032f4e895
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get Data from Azure Storage - Azure Data Explorer

Data ingestion is the process used to load data from one or more sources into a table in Azure Data Explorer. Once ingested, the data becomes available for query. In this article, you learn how to get data from Azure storage (ADLS Gen2 container, blob container, or individual blobs) into either a new or existing table.

For general information on data ingestion, see [Azure Data Explorer data ingestion overview](ingest-data-overview).

Warning

The Get Data Wizard doesn't support ingestion from Azure Storage through [private endpoints](security-network-private-endpoint) or [managed private endpoints](security-network-private-endpoint#managed-private-endpoints). Follow the instructions to get data using the [.ingest](/en-us/kusto/management/data-ingestion/ingest-from-storage-queued?view=azure-data-explorer&amp;preserve-view=true) command.

## Prerequisites

- A Microsoft account or a Microsoft Entra user identity. An Azure subscription isn't required.
- Sign-in to the [Azure Data Explorer web UI](https://dataexplorer.azure.com/home).
- An Azure Data Explorer cluster and database. [Create a cluster and database](create-cluster-and-database).
- A [storage account](/en-us/azure/storage/common/storage-quickstart-create-account?tabs=azure-portal).

## Get data

1. From the left menu, select **Query**.
2. Right-click on the database where you want to ingest the data. Select **Get data**.

    [![Screenshot of query tab, with right-click on a database and the get options dialog open.](media/get-data-storage/get-data.png)](media/get-data-storage/get-data.png#lightbox)

## Source

In the **Get data** window, the **Source** tab is selected.

Select the data source from the available list. In this example, you're ingesting data from **Azure storage**.

[![Screenshot of get data window with source tab selected.](media/get-data-storage/select-data-source.png)](media/get-data-storage/select-data-source.png#lightbox)

## Configure

1. Select a target database and table. If you want to ingest data into a new table, select **+ New table** and enter a table name.

    Note

    Table names can be up to 1024 characters including spaces, alphanumeric, hyphens, and underscores. Special characters aren't supported.
2. To add your source, select **Select container** or **Add URI**.
3. If you selected **Select container**, fill in the following fields:

    [![Screenshot of configure tab with new table entered and one sample data file selected.](media/get-data-storage/configure-tab.png)](media/get-data-storage/configure-tab.png#lightbox)

    | **Setting** | **Field description** |
    | --- | --- |
    | Subscription | The subscription ID where the storage account is located. |
    | Storage account | The name that identifies your storage account. |
    | Container | The storage container you want to ingest. |
    | **File filters (optional)** |  |
    | Folder path | Filters data to ingest files with a specific folder path. |
    | File extension | Filters data to ingest files with a specific file extension only. |
4. If you selected **Add URI**:

    1. From the storage account, generate an SAS URL for the container or individual blobs you want to ingest. Set the permissions to **Read** and **List** for containers or **Read** for individual blobs. For more information, see [Generate a SAS token](/en-us/kusto/api/connection-strings/generate-sas-token?view=azure-data-explorer&amp;preserve-view=true).
    2. Paste the URL into the **URI** field, and then select plus (**+**). You can add multiple URIs for individual blobs, or a single URI for a container.

    [![Screenshot of configure tab with the connection string pasted in the URI field.](media/get-data-storage/add-uri.png)](media/get-data-storage/add-uri.png#lightbox)

    Note

    - You can add up to 10 individual blobs. Each blob can be a max of 1 GB uncompressed.
    - You can ingest up to 5,000 blobs from a single container.
    - You can't ingest individual blobs and containers in the same ingestion.
5. Select **Next**

## Inspect

The **Inspect** tab opens with a preview of the data.

To complete the ingestion process, select **Finish**.

[![Screenshot of the inspect tab.](media/get-data-storage/inspect-data.png)](media/get-data-storage/inspect-data.png#lightbox)

Optionally:

- Use the **Schema definition file** dropdown to change the file that the schema is inferred from.
- Change the automatically inferred data format by selecting the desired format from the dropdown. See [Data formats supported by Azure Data Explorer for ingestion](ingestion-supported-formats).
- Edit columns.
- Explore Advanced options based on data type.

### Edit columns

Note

- For tabular formats (CSV, TSV, PSV), you can't map a column twice. To map to an existing column, first delete the new column.
- You can't change an existing column type. If you try to map to a column having a different format, you may end up with empty columns.

The changes you can make in a table depend on the following parameters:

- **Table** type is new or existing
- **Mapping** type is new or existing

| Table type | Mapping type | Available adjustments |
| --- | --- | --- |
| New table | New mapping | Rename column, change data type, change data source, mapping transformation, add column, delete column |
| Existing table | New mapping | Add column (on which you can then change data type, rename, and update) |
| Existing table | Existing mapping | none |

[![Screenshot of columns open for editing.](media/get-data-storage/edit-columns.png)](media/get-data-storage/edit-columns.png#lightbox)

### Mapping transformations

Some data format mappings (Parquet, JSON, and Avro) support simple ingest-time transformations. To apply mapping transformations, create or update a column in the Edit columns window.

Mapping transformations can be performed on a column of type string or datetime, with the source having data type int or long. Supported mapping transformations are:

- DateTimeFromUnixSeconds
- DateTimeFromUnixMilliseconds
- DateTimeFromUnixMicroseconds
- DateTimeFromUnixNanoseconds

### Advanced options based on data type

**Tabular (CSV, TSV, PSV)**:

- If you're ingesting tabular formats in an *existing table*, you can select the table mapping drop-down and select **Use exixting mapping**. Tabular data doesn't necessarily include the column names that are used to map source data to the existing columns. When this option is checked, mapping is done by-order, and the table schema remains the same.
- Otherwise, create a new mapping.
- To use the first row as column names, select **First row header**.

    ![Screenshot of mapping options.](media/get-data-file/add-mapping.png)

**JSON**:

- To determine column division of JSON data, select **Nested levels**, from 1 to 100.

## Summary

In the **Summary** window, all three steps are marked with green check marks when data ingestion finishes successfully. You can view the commands that were used for each step, or select a card to query, visualize, or drop the ingested data.

[![Screenshot of summary page with successful ingestion completed.](media/get-data-storage/summary.png)](media/get-data-storage/summary.png#lightbox)
