---
source: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "myUxxncaxp92Mz5XH7MFHWnPDAo="
last_modified: Mon, 14 Dec 2026 19:35:04 GMT
learn_updated_at: 2026-04-29T22:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-query-overview
sha256: f272a9739f34bb7da4a6496b08effaa954cafc67f24089b7ea2e74e2f713de97
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Log queries in Azure Monitor - Azure Monitor

[Azure Monitor Logs](data-platform-logs) is based on [Azure Data Explorer](/en-us/azure/data-explorer/data-explorer-overview) and uses the same [Kusto Query Language (KQL)](/en-us/kusto/query/) to write log queries. This rich language is designed to be easy to read and author, which allows you to start writing queries with minimal guidance.

Areas in Azure Monitor where you use queries include:

| Area | Description |
| --- | --- |
| [Log Analytics](log-analytics-overview) | Use this primary tool in the Azure portal to edit log queries and interactively analyze their results. Even if you intend to use a log query elsewhere in Azure Monitor, you typically write and test it in Log Analytics before you copy it to its final location. |
| [Log search alert rules](../alerts/alerts-overview) | Proactively identify issues from data in your workspace. Each alert rule is based on a log query that runs automatically at regular intervals. The results are inspected to determine if an alert should be created. |
| [Workbooks](../visualize/workbooks-overview) | Include the results of log queries by using different visualizations in interactive visual reports in the Azure portal. |
| [Azure dashboards](../visualize/tutorial-logs-dashboards) | Pin the results of any query into an Azure dashboard, which allows you to visualize log and metric data together and optionally share with other Azure users. |
| [Azure Logic Apps](/en-us/azure/connectors/connectors-azure-monitor-logs) | Use the results of a log query in an automated workflow by using a logic app workflow. |
| [PowerShell](/en-us/powershell/module/az.operationalinsights/invoke-azoperationalinsightsquery) | Use the results of a log query in a PowerShell script from a command line or an Azure Automation runbook that uses `Invoke-AzOperationalInsightsQuery`. |
| [Log Analytics query API](/en-us/azure/azure-monitor/logs/api/overview) | Retrieve log data from the workspace from any REST API client. The API request includes a query that runs against Azure Monitor to determine the data to retrieve. |

Important

Since July 1, 2025, querying log data and events requires TLS 1.2 or higher when using [query API endpoints for Log Analytics or Application Insights](../fundamentals/azure-monitor-network-access#logs-query-api-endpoints). For more information, see [Secure data in transit](../fundamentals/best-practices-security#secure-logs-data-in-transit).

### Azure Monitor query client libraries

Retrieve log data from the workspace via an idiomatic client library for the following ecosystems:

- [.NET](/en-us/dotnet/api/overview/azure/Monitor.Query-readme)
- [Go](https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/monitor/query/azlogs)
- [Java](/en-us/java/api/overview/azure/monitor-query-readme)
- [JavaScript](/en-us/javascript/api/overview/azure/monitor-query-readme)
- [Python](/en-us/python/api/overview/azure/monitor-query-readme)

For an example of how to implement the Azure Monitor Query client library for Python, see [Analyze data in Azure Monitor Logs using a notebook](notebooks-azure-monitor-logs).

## Get started

The best way to get started learning to write log queries by using KQL is to use the following tutorials and examples:

- [Log Analytics tutorial](log-analytics-tutorial) - Tutorial on using the features of Log Analytics, which is the tool that you use in the Azure portal to edit and run queries. It also allows you to write simple queries without directly working with the query language. If you haven't used Log Analytics before, start here so that you understand the tool you use with the other tutorials and samples.
- [KQL tutorial](/en-us/azure/data-explorer/kusto/query/tutorial?pivots=azuremonitor) - Guided walk through basic KQL concepts and common operators. This is the best place to start to come up to speed with the language itself and the structure of log queries.
- [Example queries](queries) - Description of the example queries available in Log Analytics. You can use the queries without modification or use them as samples to learn KQL.
- [Chat with your data](../aiops/observability-agent-overview#chat-with-your-data) - Use the Observability Agent to explore and analyze your log data using natural language. The agent runs KQL queries on your behalf and surfaces insights without requiring you to write queries.

## Reference documentation

[Documentation for KQL](/en-us/azure/data-explorer/kusto/query/), including the reference for all commands and operators, is available in the Azure Data Explorer documentation. Even as you get proficient at using KQL, you still regularly use the reference to investigate new commands and scenarios that you haven't used before.

## Language differences

Although Azure Monitor uses the same KQL as Azure Data Explorer, there are some differences. The [KQL documentation](/en-us/kusto/) specifies those operators that aren't supported by Azure Monitor or that have different functionality. Operators specific to Azure Monitor are documented in the Azure Monitor content. The following sections list the differences between versions of the language for quick reference.

### Not supported in Azure Monitor

**Statements**

- [Alias](/en-us/azure/kusto/query/aliasstatement)
- [Query parameters](/en-us/azure/kusto/query/queryparametersstatement)

**Functions**

- [cluster()](/en-us/azure/kusto/query/clusterfunction)
- [cursor_after()](/en-us/azure/kusto/query/cursorafterfunction)
- [cursor_before_or_at()](/en-us/azure/kusto/query/cursorbeforeoratfunction)
- [cursor_current(), current_cursor()](/en-us/azure/kusto/query/cursorcurrent)
- [database()](/en-us/azure/kusto/query/databasefunction)
- [current_principal()](/en-us/azure/kusto/query/current-principalfunction)
- [extent_id()](/en-us/azure/kusto/query/extentidfunction)
- [extent_tags()](/en-us/azure/kusto/query/extenttagsfunction)

**Operator**

[Cross-Cluster Join](/en-us/azure/kusto/query/joincrosscluster)

**Plug-ins**

- [Python plugin](/en-us/azure/kusto/query/pythonplugin)
- [sql_request plugin](/en-us/azure/kusto/query/sqlrequestplugin)

### Operators exclusive to Azure Monitor

The following operators support specific Azure Monitor features and aren't available outside of Azure Monitor:

- [workspace()](cross-workspace-query#query-across-log-analytics-workspaces-using-workspace)
- [app()](cross-workspace-query#query-across-classic-application-insights-applications-using-app)
- [resource()](cross-workspace-query#correlate-data-between-resources-using-resource)
