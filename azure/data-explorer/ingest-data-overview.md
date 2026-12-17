---
source: https://learn.microsoft.com/azure/data-explorer/ingest-data-overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "t3WESFD1aOD7xlYFUHGHfKWSyJ4="
last_modified: Mon, 07 Dec 2026 21:03:52 GMT
learn_updated_at: 2026-01-13T23:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/data-explorer/ingest-data-overview
sha256: aee670174298b896db19c06733b515efa513984b8636478a1c65f04a9df831a5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Data Explorer data ingestion overview - Azure Data Explorer

Data ingestion involves loading data into a table in your cluster. Azure Data Explorer ensures data validity, converts formats as needed, and performs manipulations like schema matching, organization, indexing, encoding, and compression. Once ingested, data is available for query.

Azure Data Explorer offers one-time ingestion or the establishment of a continuous ingestion pipeline, using either streaming or queued ingestion. To determine which is right for you, see One-time data ingestion and Continuous data ingestion.

Note

- Data is persisted in storage according to the set [retention policy](/en-us/kusto/management/retention-policy?view=azure-data-explorer&amp;preserve-view=true).
- If a single string value in a record, or the entire record, exceeds the allowed data limit of 64MB, ingestion fails.

## One-time data ingestion

One-time ingestion is helpful for the transfer of historical data, filling in missing data, and the initial stages of prototyping and data analysis. This approach facilitates fast data integration without the need for a continuous pipeline commitment.

There are multiple ways to perform one-time data ingestion. Use the following decision tree to determine the most suitable option for your use case:

[!\[Flow chart for one-time ingestion decision making.\](media/ingest-data-overview/one-time-ingestion.png)
 "Diagram that acts as a decision tree for one-time ingestion. If you're ingesting historical data, you should follow the guidance in the Ingest historical data document. If you're not ingesting historical data, and the data is in a supported data format, we recommend using the Get data experience. If the data is in an unsupported format, you can integrate with Azure Data Factory or write your own custom code using the Kusto client libraries. Articles with guidance on each of these options are linked to directly following this flow chart."](media/ingest-data-overview/one-time-ingestion.png#lightbox)

For more information, see the relevant documentation:

| Callout | Relevant documentation |
| --- | --- |
| ![](media/ingest-data-overview/callout-a.png) | See the [data formats supported by Azure Data Explorer for ingestion](ingestion-supported-formats). |
| ![](media/ingest-data-overview/callout-b.png) | See the [file formats supported for Azure Data Factory pipelines](/en-us/azure/data-explorer/ingestion-supported-formats). |
| ![](media/ingest-data-overview/callout-1.png) | To import data from an existing storage system, see [How to ingest historical data into Azure Data Explorer](ingest-data-historical). |
| ![](media/ingest-data-overview/callout-2.png) | In the [Azure Data Explorer web UI](https://dataexplorer.azure.com/home), you can get data from a [local file](get-data-file), [Amazon S3](get-data-amazon-s3), or [Azure Storage](get-data-storage). |
| ![](media/ingest-data-overview/callout-3.png) | To integrate with Azure Data Factory, see [Copy data to Azure Data Explorer by using Azure Data Factory](data-factory-load-data). |
| ![](media/ingest-data-overview/callout-4.png) | [Kusto client libraries](/en-us/kusto/api/client-libraries?view=azure-data-explorer&amp;preserve-view=true) are available for C#, Python, Java, JavaScript, TypeScript, and Go. You can write code to manipulate your data and then use the Kusto Ingest library to ingest data into your Azure Data Explorer table. The data must be in one of the [supported formats](ingestion-supported-formats) prior to ingestion. |

## Continuous data ingestion

Continuous ingestion excels in situations demanding immediate insights from live data. For example, continuous ingestion is useful for monitoring systems, log and event data, and real-time analytics.

Continuous data ingestion involves setting up an ingestion pipeline with either streaming or queued ingestion:

- **Streaming ingestion**: This method ensures near-real-time latency for small sets of data per table. Data is ingested in micro batches from a streaming source, initially placed in the row store, and then transferred to column store extents. For more information, see [Configure streaming ingestion](ingest-data-streaming).
- **Queued ingestion**: This method is optimized for high ingestion throughput. Data is batched based on ingestion properties, with small batches then merged and optimized for fast query results. By default, the maximum queued values are 5 minutes, 1000 items, or a total size of 1 GB. The data size limit for a queued ingestion command is 6 GB. This method uses retry mechanisms to mitigate transient failures and follows the 'at least once' messaging semantics to ensure no messages are lost in the process. For more information about queued ingestion, see [Ingestion batching policy](/en-us/kusto/management/batching-policy?view=azure-data-explorer&amp;preserve-view=true).

Note

For most scenarios, we recommend using queued ingestion as it is the more performant option.

Note

Queued ingestion ensures reliable data buffering for up to 7 days. However, if the cluster lacks sufficient capacity to complete ingestion within this retention window, data will be dropped once the 7-day limit is exceeded. To avoid data loss and ingestion delays, please ensure your cluster has enough resources to process the queued data within the 7-day period.

There are multiple ways to configure continuous data ingestion. Use the following decision tree to determine the most suitable option for your use case:

[!\[Diagram of decision tree for continuous ingestion.\](media/ingest-data-overview/continuous-ingestion.png)
 "Flow chart for continuous ingestion decision making. First, determine the type and location of your data. For event data, you can create an Event Hubs data connection or ingest data with Apache Kafka. For IoT data, you can create an IoT Hubs data connection. For data in Azure Storage, you can create an Event Grid data connection. For data stored in other places, check the connectors overview to see if there's a dedicated connector that can fit your use case. If so, follow the guidance to use that connector. If not, write custom code using Kusto client libraries. Articles with guidance on each of these options are linked to directly following this flow chart."](media/ingest-data-overview/continuous-ingestion.png#lightbox)

For more information, see the relevant documentation:

| Callout | Relevant documentation |
| --- | --- |
| ![](media/ingest-data-overview/callout-a.png) | For a list of connectors, see [Connectors overview](integrate-data-overview). |
| ![](media/ingest-data-overview/callout-1.png) | [Create an Event Hubs data connection](create-event-hubs-connection). Integration with Event Hubs provides services such as throttling, retries, monitoring, and alerts. |
| ![](media/ingest-data-overview/callout-2.png) | [Ingest data from Apache Kafka](ingest-data-kafka), a distributed streaming platform for building real-time streaming data pipelines. |
| ![](media/ingest-data-overview/callout-3.png) | [Create an IoT Hub data connection](create-iot-hub-connection). Integration with IoT Hubs provides services such as throttling, retries, monitoring, and alerts. |
| ![](media/ingest-data-overview/callout-4.png) | [Create an Event Grid data connection](create-event-grid-connection). Integration with Event Grid provides services such as throttling, retries, monitoring, and alerts. |
| ![](media/ingest-data-overview/callout-5.png) | See the guidance for the relevant connector, such as Apache Spark, Apache Kafka, Azure Cosmos DB, Fluent Bit, Logstash, Open Telemetry, Power Automate, Splunk, and more. For more information, see [Connectors overview](integrate-data-overview). |
| ![](media/ingest-data-overview/callout-6.png) | [Kusto client libraries](/en-us/kusto/api/client-libraries?view=azure-data-explorer&amp;preserve-view=true) are available for C#, Python, Java, JavaScript, TypeScript, and Go. You can write code to manipulate your data and then use the Kusto Ingest library to ingest data into your Azure Data Explorer table. The data must be in one of the [supported formats](ingestion-supported-formats) prior to ingestion. |

Note

Streaming ingestion isn't supported for all ingestion methods. For support details, check the documentation for the specific ingestion method.

## Direct ingestion with management commands

Azure Data Explorer offers the following ingestion management commands, which ingest data directly to your cluster instead of using the data management service. They should be used only for exploration and prototyping and not in production or high-volume scenarios.

- **Inline ingestion**: The [.ingest inline command](/en-us/kusto/management/data-ingestion/ingest-inline?view=azure-data-explorer&amp;preserve-view=true) contains the data to ingest being a part of the command text itself. This method is intended for improvised testing purposes.
- **Ingest from query**: The [.set, .append, .set-or-append, or .set-or-replace commands](/en-us/kusto/management/data-ingestion/ingest-from-query?view=azure-data-explorer&amp;preserve-view=true) indirectly specifies the data to ingest as the results of a query or a command.
- **Ingest from storage**: The [.ingest into command](/en-us/kusto/management/data-ingestion/ingest-from-storage?view=azure-data-explorer&amp;preserve-view=true) gets the data to ingest from external storage, such as Azure Blob Storage, accessible by your cluster and pointed-to by the command.

Note

In the event of a failure, ingestion is performed again, and is retried for up to 48 hours using the exponential backoff method for wait time between tries.

## Compare ingestion methods

The following table compares the main ingestion methods:

| Ingestion name | Data type | Maximum file size | Streaming, queued, direct | Most common scenarios | Considerations |
| --- | --- | --- | --- | --- | --- |
| [Apache Spark connector](spark-connector) | Every format supported by the Spark environment | Unlimited | Queued | Existing pipeline, preprocessing on Spark before ingestion, fast way to create a safe (Spark) streaming pipeline from the various sources the Spark environment supports. | Consider cost of Spark cluster. For batch write, compare with Azure Data Explorer data connection for Event Grid. For Spark streaming, compare with the data connection for event hub. |
| [Azure Data Factory (ADF)](data-factory-integration) | [Supported data formats](/en-us/azure/data-factory/copy-activity-overview#supported-data-stores-and-formats) | Unlimited. Inherits ADF restrictions. | Queued or per ADF trigger | Supports formats that are unsupported, such as Excel and XML, and can copy large files from over 90 sources, from on-premises to cloud | This method takes relatively more time until data is ingested. ADF uploads all data to memory and then begins ingestion. |
| [Event Grid](ingest-data-event-grid-overview) | [Supported data formats](ingest-data-event-grid-overview#data-format) | 6 GB uncompressed | Queued | Continuous ingestion from Azure storage, external data in Azure storage | Ingestion can be triggered by blob renaming or blob creation actions |
| [Event Hub](ingest-data-event-hub-overview) | [Supported data formats](ingest-data-event-hub-overview#data-format) | N/A | Queued, streaming | Messages, events |  |
| [Get data experience](get-data-file) | \*SV, JSON | 1 GB uncompressed | Queued or direct ingestion | One-off, create table schema, definition of continuous ingestion with Event Grid, bulk ingestion with container (up to 5,000 blobs; no limit when using historical ingestion) |  |
| [IoT Hub](ingest-data-iot-hub-overview) | [Supported data formats](ingest-data-iot-hub-overview#data-format) | N/A | Queued, streaming | IoT messages, IoT events, IoT properties |  |
| [Kafka connector](ingest-data-kafka) | Avro, ApacheAvro, JSON, CSV, Parquet, and ORC | Unlimited. Inherits Java restrictions. | Queued, streaming | Existing pipeline, high volume consumption from the source. | Preference can be determined by the existing use of a multiple producers or consumer service or the desired level of service management. |
| [Kusto client libraries](/en-us/kusto/api/client-libraries?view=azure-data-explorer&amp;preserve-view=true) | [Supported data formats](ingestion-supported-formats) | 1 GB uncompressed | Queued, streaming, direct | Write your own code according to organizational needs | Programmatic ingestion is optimized for reducing ingestion costs (COGs) by minimizing storage transactions during and following the ingestion process. |
| [LightIngest](lightingest) | [Supported data formats](ingestion-supported-formats) | 1 GB uncompressed | Queued or direct ingestion | Data migration, historical data with adjusted ingestion timestamps, bulk ingestion | Case-sensitive and space-sensitive |
| [Logic Apps](/en-us/kusto/tools/logicapps?view=azure-data-explorer&amp;preserve-view=true) | [Supported data formats](ingestion-supported-formats) | 1 GB uncompressed | Queued | Used to automate pipelines |  |
| [LogStash](ingest-data-logstash) | JSON | Unlimited. Inherits Java restrictions. | Queued | Existing pipeline, use the mature, open source nature of Logstash for high volume consumption from the input(s). | Preference can be determined by the existing use of a multiple producers or consumer service or the desired level of service management. |
| [Power Automate](flow) | [Supported data formats](ingestion-supported-formats) | 1 GB uncompressed | Queued | Ingestion commands as part of flow. Used to automate pipelines. |  |

For information on other connectors, see [Connectors overview](integrate-data-overview).

## Permissions

The following list describes the [permissions](/en-us/kusto/access-control/role-based-access-control?view=azure-data-explorer&amp;preserve-view=true) required for various ingestion scenarios:

- To create a new table, you must have at least Database User permissions.
- To ingest data into an existing table, without changing its schema, you must have at least Table Ingestor permissions.
- To change the schema of an existing table, you must have at least Table Admin or Database Admin permissions.

The following table describes the permissions required for each ingestion method:

| Ingestion method | Permissions |
| --- | --- |
| One-time ingestion | At least Table Ingestor |
| Continuous streaming ingestion | At least Table Ingestor |
| Continuous queued ingestion | At least Table Ingestor |
| Direct inline ingestion | At least Table Ingestor and also Database Viewer |
| Direct ingestion from query | At least Table Ingestor and also Database Viewer |
| Direct ingestion from storage | At least Table Ingestor |

For more information, see [Kusto role-based access control](/en-us/kusto/access-control/role-based-access-control?view=azure-data-explorer&amp;preserve-view=true).

## The ingestion process

The following steps outline the general ingestion process:

1. **Set batching policy (optional)**: Data is batched based on the [ingestion batching policy](/en-us/kusto/management/batching-policy). For guidance, see [Optimize for throughput](/en-us/kusto/api/netfx/kusto-ingest-best-practices?view=azure-data-explorer&amp;preserve-view=true#optimize-for-throughput).
2. **Set retention policy (optional)**: If the database retention policy isn't suitable for your needs, override it at the table level. For more information, see [Retention policy](/en-us/kusto/management/retention-policy?view=azure-data-explorer&amp;preserve-view=true).
3. **Create a table**: If you're using the Get data experience, you can create a table as part of the ingestion flow. Otherwise, create a table prior to ingestion in the [Azure Data Explorer web UI](create-table-wizard) or with the [.create table command](/en-us/kusto/management/create-table-command?view=azure-data-explorer&amp;preserve-view=true).
4. **Create a schema mapping**: [Schema mappings](/en-us/kusto/management/mappings?view=azure-data-explorer&amp;preserve-view=true) help bind source data fields to destination table columns. Different types of mappings are supported, including row-oriented formats like CSV, JSON, and AVRO, and column-oriented formats like Parquet. In most methods, mappings can also be [precreated on the table](/en-us/kusto/management/create-ingestion-mapping-command?view=azure-data-explorer&amp;preserve-view=true).
5. **Set update policy (optional)**: Certain data formats like Parquet, JSON, and Avro enable straightforward ingest-time transformations. For more intricate processing during ingestion, use the [update policy](/en-us/kusto/management/update-policy?view=azure-data-explorer&amp;preserve-view=true). This policy automatically executes extractions and transformations on ingested data within the original table, then ingests the modified data into one or more destination tables.
6. **Ingest data**: Use your preferred ingestion tool, connector, or method to bring in the data.
