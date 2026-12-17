---
source: https://learn.microsoft.com/azure/data-explorer/data-explorer-overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "zxwAjLyUOPGQC2X3dYwcnuIiBZ0="
last_modified: Mon, 07 Dec 2026 19:44:59 GMT
learn_updated_at: 2026-07-23T22:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/data-explorer/data-explorer-overview
sha256: dcf3f5a5babbe2621f40181a4a2ae5e8af9a50dc42e5d2049873f0dfaac46efd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is Azure Data Explorer? - Azure Data Explorer

Azure Data Explorer is a fully managed, high-performance, big data analytics platform that makes it easy to analyze high volumes of data in near real time. The Azure Data Explorer toolbox gives you an end-to-end solution for data ingestion, query, visualization, and management.

By analyzing structured, semi-structured, and unstructured data across time series, and by using machine learning, Azure Data Explorer makes it simple to extract key insights, spot patterns and trends, and create forecasting models. Azure Data Explorer uses a traditional relational model, organizing data into tables with strongly typed schemas. Tables are stored within databases, and a cluster can manage multiple databases. Azure Data Explorer is scalable, secure, robust, and enterprise-ready. It's useful for log analytics, time series analytics, IoT, and general-purpose exploratory analytics.

Other services built on its query language, [Kusto Query Language (KQL)](/en-us/kusto/query/index?view=azure-data-explorer&amp;preserve-view=true), extend Azure Data Explorer capabilities. These services include [Azure Monitor Logs](/en-us/azure/azure-monitor/logs/log-analytics-overview), [Application Insights](/en-us/azure/azure-monitor/app/app-insights-overview), and [Microsoft Defender for Endpoint](/en-us/defender-endpoint/microsoft-defender-endpoint).

## When should you use Azure Data Explorer?

Use the following questions to help decide if Azure Data Explorer is right for your use case:

- **Interactive analytics**: Is interactive analysis part of the solution? For example, aggregation, correlation, or anomaly detection.
- **Variety, velocity, volume**: Is your schema diverse? Do you need to ingest massive amounts of data in near real time?
- **Data organization**: Do you want to analyze raw data? For example, data that isn't a fully curated star schema.
- **Query concurrency**: Will multiple users or processes use Azure Data Explorer?
- **Build vs. buy**: Do you plan on customizing your data platform?

Azure Data Explorer is ideal for enabling interactive analytics capabilities over high-velocity, diverse raw data. Use the following decision tree to help you decide if Azure Data Explorer is right for you:

![Decision tree diagram that guides you through when to use Azure Data Explorer based on your analytics needs.](media/data-explorer-overview/decision-tree.png)

## What makes Azure Data Explorer unique?

### Data velocity, variety, and volume

With Azure Data Explorer, you can ingest terabytes of data in minutes via queued ingestion or streaming ingestion. You can query petabytes of data, with results returned within milliseconds to seconds. Azure Data Explorer provides high velocity (millions of events per second), low latency (seconds), and linear scale ingestion of raw data. Ingest your data in different formats and structures, flowing from various pipelines and sources.

### User-friendly query language

Query Azure Data Explorer by using [Kusto Query Language (KQL)](/en-us/kusto/query/index?view=azure-data-explorer&amp;preserve-view=true), an open-source language that the Azure Data Explorer team created. The language is simple to understand and learn, and highly productive. You can use simple operators and advanced analytics. Azure Data Explorer also supports [T-SQL](t-sql).

### Advanced analytics

Use Azure Data Explorer for time series analysis with a large set of functions, including adding and subtracting time series, filtering, regression, seasonality detection, geospatial analysis, anomaly detection, scanning, and forecasting. Time series functions are optimized to process thousands of time series in seconds. Pattern detection is easy with cluster plugins that can diagnose anomalies and do root-cause analysis. You can also extend Azure Data Explorer capabilities by [embedding Python code](/en-us/kusto/query/python-plugin?view=azure-data-explorer&amp;preserve-view=true) in KQL queries.

### Easy-to-use wizard

The [get data experience](ingest-data-overview) makes the data ingestion process easy, fast, and intuitive. The [Azure Data Explorer web UI](web-query-data) provides an intuitive and guided experience that helps you quickly start ingesting data, creating database tables, and mapping structures. It enables one-time or continuous ingestion from various sources and in various data formats. Table mappings and schema are automatically suggested and easy to modify.

### Versatile data visualization

Data visualization helps you gain important insights. Azure Data Explorer offers built-in visualization and [dashboarding](azure-data-explorer-dashboards) out of the box, with support for various charts and visualizations. It has native integration with [Power BI](power-bi-data-connector?tabs=connector), native connectors for [Grafana](grafana), [Kibana](k2bridge), and Databricks, and ODBC support for [Tableau](tableau), [Sisense](sisense), Qlik, and more.

### Automatic ingest, process, and export

Azure Data Explorer supports server-side stored functions, continuous ingest, and continuous export to Azure Data Lake Storage. It also supports ingestion-time mapping transformations on the server side, update policies, and precomputed scheduled aggregates with materialized views.

## Azure Data Explorer flow

The following diagram shows the different aspects of working with Azure Data Explorer.

![Diagram that shows the Azure Data Explorer workflow, from creating a database through ingesting, querying, and visualizing data.](media/data-explorer-overview/workflow.png)

When you interact with Azure Data Explorer, you typically follow this workflow:

Note

You can access your Azure Data Explorer resources either in the [Azure Data Explorer web UI](web-query-data) or by using [SDKs](/en-us/kusto/api/index?view=azure-data-explorer&amp;preserve-view=true).

1. **Create a database:** Create a *cluster*, and then create one or more *databases* in that cluster. Each Azure Data Explorer cluster can hold up to 10,000 databases, and each database can hold up to 10,000 tables. The data in each table is stored in data shards, also called *extents*. All data is automatically indexed and partitioned based on the ingestion time. This storage architecture means you can store a large amount of varied data, and you get fast access when querying it. [Quickstart: Create an Azure Data Explorer cluster and database](create-cluster-and-database)
2. **Ingest data:** Load data into database tables so that you can run queries against it. Azure Data Explorer supports several [ingestion methods](ingest-data-overview), each with its own target scenarios. These methods include ingestion tools, connectors and plugins to diverse services, managed pipelines, programmatic ingestion using SDKs, and direct access to ingestion. Get started with the [get data experience](ingest-data-overview).
3. **Query a database:** Azure Data Explorer uses [Kusto Query Language](/en-us/kusto/query/index?view=azure-data-explorer&amp;preserve-view=true), which is an expressive, intuitive, and highly productive query language. It offers a smooth transition from simple one-liners to complex data processing scripts, and it supports querying structured, semi-structured, and unstructured (text search) data. The language has a wide variety of query operators and functions, including [aggregation](/en-us/kusto/query/aggregation-functions?view=azure-data-explorer&amp;preserve-view=true), filtering, [time series functions](/en-us/kusto/query/time-series-analysis?view=azure-data-explorer&amp;preserve-view=true), [geospatial functions](/en-us/kusto/query/geospatial-grid-systems?view=azure-data-explorer&amp;preserve-view=true), [joins](/en-us/kusto/query/join-operator?view=azure-data-explorer&amp;preserve-view=true), and [unions](/en-us/kusto/query/union-operator?view=azure-data-explorer&amp;preserve-view=true). KQL supports [cross-cluster and cross-database queries](/en-us/kusto/query/cross-cluster-or-database-queries?view=azure-data-explorer&amp;preserve-view=true), and it's feature rich for parsing formats such as JSON and XML. The language also natively supports advanced analytics.

    Use the web application to run, review, and share queries and results. You can also send queries programmatically (using an SDK) or to a REST API endpoint. If you're familiar with SQL, get started with the [SQL to Kusto cheat sheet](/en-us/kusto/query/sql-cheat-sheet?view=azure-data-explorer&amp;preserve-view=true) and [Quickstart: Query data in the Azure Data Explorer web UI](web-query-data).
4. **Visualize results:** Use different visual displays of your data in the native Azure Data Explorer [dashboards](azure-data-explorer-dashboards). You can also display your results by using connectors to some of the [leading visualization services](integrate-visualize-overview), such as [Power BI](power-bi-data-connector?tabs=connector) and [Grafana](grafana). Azure Data Explorer also has [ODBC](connect-odbc) and JDBC connector support for tools such as [Tableau](tableau) and [Sisense](sisense).

## Provide feedback

To share feedback about Azure Data Explorer and Kusto Query Language, use the following resources:

- Ask questions:
    - [Stack Overflow](https://stackoverflow.com/questions/tagged/azure-data-explorer)
    - [Microsoft Tech Community](https://techcommunity.microsoft.com/t5/Azure-Data-Explorer/bd-p/Kusto)
- [Submit product suggestions on the Azure feedback forum](https://feedback.azure.com/d365community/forum/a952add5-eb24-ec11-b6e6-000d3a4f0da0)
