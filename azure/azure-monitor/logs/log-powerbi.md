---
source: https://learn.microsoft.com/azure/azure-monitor/logs/log-powerbi
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "t5nIhLQSvBQJsA5ckdnZ8Vt5+lQ="
last_modified: Mon, 14 Dec 2026 20:04:02 GMT
learn_updated_at: 2026-05-11T12:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-powerbi
sha256: c63e0ee7684a8a82a2b9f6164e17f52ec6debec680440f4be260a62b2a9954a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Log Analytics integration with Power BI - Azure Monitor

[Azure Monitor Logs](data-platform-logs) provides an end-to-end solution for ingesting logs. From [Log Analytics](../data-platform), Azure Monitor's user interface for querying logs, you can connect log data to Microsoft's [Power BI](https://powerbi.microsoft.com/) data visualization platform.

This article explains how to connect Log Analytics to Power BI by exporting query results. Use the exported data from Log Analytics to build reports and dashboards in Power BI.

Note

Use free Power BI features to integrate and create reports and dashboards. More advanced features, such as sharing your work, scheduled refreshes, dataflows, and incremental refresh might require purchasing a Power BI Pro or Premium account. For more information, see [Learn more about Power BI pricing and features](https://powerbi.microsoft.com/pricing/).

## Prerequisites

- To export the query to a .txt file that you can use in Power BI Desktop, you need [Power BI Desktop](https://powerbi.microsoft.com/desktop/).
- To create a new dataset based on your query directly in the Power BI service:
    - You need a Power BI account.
    - You must give permission in Azure for the Power BI service to write logs. For more information, see [Prerequisites to configure Azure Log Analytics for Power BI](/en-us/power-bi/transform-model/log-analytics/desktop-log-analytics-configure#prerequisites).

## Permissions required

- To export the query to a .txt file that you can use in Power BI Desktop, you need `Microsoft.OperationalInsights/workspaces/query/*/read` permissions to the Log Analytics workspaces you query, as provided by the [Log Analytics Reader built-in role](manage-access#log-analytics-reader), for example.
- To create a new dataset based on your query directly in the Power BI service, you need `Microsoft.OperationalInsights/workspaces/write` permissions to the Log Analytics workspaces you query, as provided by the [Log Analytics Contributor built-in role](manage-access#log-analytics-contributor), for example.

## Connect to Power BI from Log Analytics

To export log data to Power BI, start with a query in Log Analytics:

1. In the [Azure portal](https://portal.azure.com), go to your Log Analytics workspace.
2. Select **Logs** to open the Log Analytics query editor.
3. Write or select a [Kusto Query Language (KQL)](/en-us/azure/data-explorer/kusto/query/) query that returns the data you want to visualize in Power BI.
4. Select **Run** to verify the query returns the expected results.
5. On the toolbar, select **Export**, and then choose one of the **Power BI** options described in the next section.

## Create Power BI datasets and reports from Log Analytics queries

The **Export** menu provides two options for working with your Log Analytics query results in Power BI:

[![Screenshot showing Export to Power BI option in the Log Analytics Export menu.](media/log-powerbi/export-to-power-bi-log-analytics-option.png)](media/log-powerbi/export-to-power-bi-log-analytics-option.png#lightbox)

- **Power BI (as an M query)**: This option exports the query to a .txt file that contains an [M (Power Query formula language)](/en-us/powerquery-m/) script with the connection details for your Log Analytics workspace. Open this file in Power BI Desktop to load the query results as a data source. Use this option when you need to model or transform data in ways that aren't available in the Power BI service. Otherwise, consider exporting the query as a new dataset.
- **Power BI (new Dataset)**: This option creates a new dataset based on your query directly in the Power BI service. After you create the dataset, you can create reports, use Analyze in Excel, share it with others, and use other Power BI features. For more information, see [Create a Power BI dataset directly from Log Analytics](/en-us/power-bi/connect-data/create-dataset-log-analytics).

Note

The export operation is subject to the [Log Analytics Query API limits](../service-limits#la-query-api). If your query results exceed the maximum size of data returned by the Query API, the operation exports partial results.

## Collect data with Power BI dataflows

[Power BI dataflows](/en-us/power-bi/service-dataflows-overview) provide an alternative way to bring Log Analytics data into Power BI. A dataflow is a cloud-based ETL (extract, transform, and load) process that collects, transforms, and stores data for use across multiple Power BI datasets.

Use dataflows when you need to:

- Centralize data preparation logic that multiple datasets and reports share.
- Combine Log Analytics data with data from other sources before modeling.
- Schedule data refresh without requiring Power BI Desktop.

To connect a dataflow to Log Analytics, add an Azure Log Analytics connector as a data source in your dataflow. For more information, see [Create and use dataflows in Power BI](/en-us/power-bi/transform-model/dataflows/dataflows-create).

## Incremental refresh

Both Power BI datasets and Power BI dataflows support incremental refresh. Incremental refresh for datasets is available with Power BI Pro and Premium licenses. Incremental refresh for dataflows requires Power BI Premium.

Incremental refresh runs small queries and updates smaller amounts of data per run instead of ingesting all the data again and again when you run the query. You can save large amounts of data but add a new increment of data every time the query is run. This behavior is ideal for longer-running reports.

Power BI incremental refresh relies on the existence of a **datetime** field in the result set. Before you configure incremental refresh, make sure your Log Analytics query result set includes at least one **datetime** field.

To learn more and how to configure incremental refresh, see [Power BI datasets and incremental refresh](/en-us/power-bi/service-premium-incremental-refresh) and [Power BI dataflows and incremental refresh](/en-us/power-bi/service-dataflows-incremental-refresh).

## Reports and dashboards

After your data is available in Power BI, you can create reports and dashboards to visualize your log data. Common use cases include:

- Building dashboards that show operational health metrics from Azure Monitor logs.
- Creating trend reports that track log query results over time.
- Sharing insights with stakeholders who don't have access to Log Analytics.

For more information, see [Create and share your first Power BI report](/en-us/training/modules/build-your-first-power-bi-report/) and [Introduction to dashboards for Power BI designers](/en-us/power-bi/create-reports/service-dashboards).
