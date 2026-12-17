---
source: https://learn.microsoft.com/azure/azure-monitor/logs/query-audit
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "oo3N/SLWGTWrjtBMxo3E248kL3U="
last_modified: Mon, 14 Dec 2026 19:35:42 GMT
learn_updated_at: 2026-08-25T17:19:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/query-audit
sha256: 1253602f6f1f54a9b0da3e21cbce475c5229bb6e311f19268b55e1cc9112bf4c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit queries in Azure Monitor log queries - Azure Monitor

Log query audit logs provide telemetry about log queries run in Azure Monitor. This includes information such as when a query was run, who ran it, what tool was used, the query text, and performance statistics describing the query's execution.

## Configure query auditing

Query auditing is enabled with a [diagnostic setting](../essentials/diagnostic-settings) on the Log Analytics workspace. This allows you to send audit data to the current workspace or any other workspace in your subscription, to Azure Event Hubs to send outside of Azure, or to Azure Storage for archiving.

### Configure auditing in the Azure portal

Access the diagnostic setting for a Log Analytics workspace in the Azure portal in either of the following locations:

- From the **Azure Monitor** menu, select **Diagnostic settings**, and then locate and select the workspace.

    [![Screenshot of diagnostic settings Azure Monitor.](media/query-audit/diagnostic-setting-monitor.png)](media/query-audit/diagnostic-setting-monitor.png#lightbox)
- From the **Log Analytics workspaces** menu, select the workspace, and then select **Diagnostic settings**.

    [![Screenshot of diagnostic settings Log Analytics workspace.](media/query-audit/diagnostic-setting-workspace.png)](media/query-audit/diagnostic-setting-workspace.png#lightbox)

### Configure auditing by using a Resource Manager template

Get an example Resource Manager template from [Diagnostic setting for Log Analytics workspace](../essentials/resource-manager-diagnostic-settings#diagnostic-setting-for-a-log-analytics-workspace).

## Audit data

An audit record is created each time a query is run. If you send the data to a Log Analytics workspace, it's stored in a table called *LAQueryLogs*. The following table describes the properties in each record of the audit data.

| Field | Description |
| --- | --- |
| TimeGenerated | UTC time when query was submitted. |
| CorrelationId | Unique ID to identify the query. Can be used in troubleshooting scenarios when contacting Microsoft for assistance. |
| AADObjectId | Microsoft Entra ID of the user account that started the query. |
| AADTenantId | ID of the tenant of the user account that started the query. |
| AADEmail | Email of the user account that started the query. |
| AADClientId | ID and resolved name of the application used to start the query. |
| RequestClientApp | Resolved name of the application used to start the query. For more information, see request client app. |
| QueryTimeRangeStart | Start of the time range selected for the query. This property might not be populated in certain scenarios such as when you start the query from Log Analytics, and specify the time range inside the query rather than using the time picker. |
| QueryTimeRangeEnd | End of the time range selected for the query. This property might not be populated in certain scenarios such as when you start the query from Log Analytics, and specify the time range inside the query rather than using the time picker. |
| QueryText | Text of the query that was run. |
| RequestTarget | API URL was used to submit the query. |
| RequestContext | List of resources that the query was requested to run against. Contains up to three string arrays: workspaces, applications, and resources. Subscription or resource group-targeted queries show as *resources*. Includes the target implied by RequestTarget. The resource ID for each resource is included if it can be resolved. It might not resolve if an error occurs when accessing the resource. In this case, the specific text from the query is used. If the query uses an ambiguous name, such as a workspace name existing in multiple subscriptions, this ambiguous name is used. |
| RequestContextFilters | Set of filters specified as part of the query invocation. Includes up to three possible string arrays: - ResourceTypes - type of resource to limit the scope of the query - Workspaces - list of workspaces to limit the query to- WorkspaceRegions - list of workspace regions to limit the query |
| ResponseCode | HTTP response code returned when the query was submitted. |
| ResponseDurationMs | Time for the response to be returned. |
| ResponseRowCount | Total number of rows returned by the query. |
| StatsCPUTimeMs | Total compute time used for computing, parsing and data fetching. Only populated if query returns with status code 200. |
| StatsDataProcessedKB | Amount of data that was accessed to process the query. Influenced by the size of the target table, time span used, filters applied, and the number of columns referenced. Only populated if query returns with status code 200. |
| StatsDataProcessedStart | Time of oldest data that was accessed to process the query. Influenced by the query explicit time span and filters applied. This might be larger than the explicit time span due to data partitioning. Only populated if query returns with status code 200. |
| StatsDataProcessedEnd | Time of newest data that was accessed to process the query. Influenced by the query explicit time span and filters applied. This might be larger than the explicit time span due to data partitioning. Only populated if query returns with status code 200. |
| StatsWorkspaceCount | Number of workspaces accessed by the query. Only populated if query returns with status code 200. |
| StatsRegionCount | Number of regions accessed by the query. Only populated if query returns with status code 200. |

### Request Client App

| RequestClientApp | Description |
| --- | --- |
| AAPBI | [Log Analytics integration with Power BI](log-powerbi). |
| AppAnalytics | Experiences of Log Analytics in the Azure portal (such as the **Logs** blade). |
| AppInsightsPortalExtension | [Workbooks](../visualize/workbooks-data-sources#logs-analytics-tables-application-insights) or [Application insights](../app/app-insights-overview). |
| ASC\_Portal | Microsoft Defender for Cloud. |
| ASI\_Portal | Microsoft Sentinel. |
| AzureAutomation | [Azure Automation](/en-us/azure/automation/overview). |
| AzureMonitorLogsConnector | [Azure Monitor Logs Connector](/en-us/azure/connectors/connectors-azure-monitor-logs). |
| csharpsdk | [Log Analytics Query API](api/overview). |
| Draft-Monitor | [Log search alert creation in the Azure portal](../alerts/alerts-create-new-alert-rule?tabs=log). |
| Grafana | [Grafana connector](../visualize/visualize-grafana-overview). |
| IbizaExtension | Experiences of Log Analytics in the Azure portal. |
| infraInsights/container | [Container insights](../containers/kubernetes-monitoring-overview). |
| infraInsights/vm | [VM insights](../vm/vminsights-overview). |
| LogAnalyticsExtension | [Azure Dashboard](/en-us/azure/azure-portal/azure-portal-dashboards). |
| LogAnalyticsPSClient | [Log Analytics Query API](api/overview). |
| OmsAnalyticsPBI | Log Analytics integration with [Power BI](log-powerbi). |
| PowerBIConnector | Log Analytics integration with [Power BI](log-powerbi). |
| Sentinel-Investigation-Queries | Microsoft Sentinel. |
| Sentinel-DataCollectionAggregator | Microsoft Sentinel. |
| Sentinel-analyticsManagement-customerQuery | Microsoft Sentinel. |
| Unknown | [Log Analytics Query API](api/overview). |
| UpdateManagement | [Update Management](/en-us/azure/automation/update-management/overview). |
| M365D\_AdvancedHunting | Advanced hunting in Microsoft Defender |

## Query audit logging considerations

- The system logs queries only when you execute them in a user context. It doesn't log any service-to-service queries within Azure. This exclusion covers two main sets of queries: billing calculations and automated alert executions. For alerts, the system doesn't log alert queries triggered on a schedule. The initial execution of the alert in the alert creation screen runs in a user context though and is available for audit purposes.
- Performance statistics aren't available for queries that come from the Azure Data Explorer proxy. All other data for these queries is still populated.
- The system supports the *h* hint on strings that [obfuscates string literals](/en-us/azure/data-explorer/kusto/query/scalar-data-types/string#obfuscated-string-literals) (it didn't previously).
- For queries that include data from multiple workspaces, the system captures the query only in those workspaces to which you have access.

## Query audit data ingestion costs

There's no cost for enabling query auditing, but you might incur charges for the data ingested. Check [Azure Monitor pricing](https://azure.microsoft.com/pricing/details/monitor/) for the destination where you're collecting data.
