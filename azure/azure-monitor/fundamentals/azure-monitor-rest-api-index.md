---
source: https://learn.microsoft.com/azure/azure-monitor/fundamentals/azure-monitor-rest-api-index
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "NzsoeVQuENITRxB0U6xeF02qw4w="
last_modified: Mon, 14 Dec 2026 19:02:32 GMT
learn_updated_at: 2026-11-19T07:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/azure-monitor-rest-api-index
sha256: f79dfb55630eaf7d81ffae6bf0f3e0fd37ae6104a042fd5be61102491316dcfc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor REST API Index - Azure Monitor

Azure Monitor has a wide assortment of APIs. This index includes APIs for Azure Monitor, Azure Monitor health models, Application Insights, and Azure Monitor Logs.

Note

The Azure Monitor section does include the managed service *Managed Prometheus*, but other managed services such as *Azure Managed Grafana* and *Azure Monitor SCOM Managed Instance* use their own REST APIs and aren't included in this index.

For more information, see [Azure Managed Grafana REST API Reference](/en-us/rest/api/managed-grafana/) and [System Center Operations Manager REST API Reference](/en-us/rest/operationsmanager/).

## Authentication and token audiences

Every Azure Monitor REST API authenticates with a Microsoft Entra ID access token. Request the token for the audience that matches the API you're calling, because a token issued for one audience is rejected by the others.

The **endpoint** is the host you send the request to. The **token audience** is what you request the token for. The two differ for some APIs, most notably Logs query.

| API group | Endpoint | Token audience |
| --- | --- | --- |
| Azure Monitor ARM APIs | `management.azure.com` | `https://management.azure.com` |
| Custom metrics ingestion | `<region>.monitoring.azure.com` | `https://monitoring.azure.com` |
| [Managed Prometheus query](../metrics/prometheus-api-promql) | `<workspace>.<region>.prometheus.monitor.azure.com` | `https://prometheus.monitor.azure.com` |
| Application Insights data plane | `api.applicationinsights.io` | `https://api.applicationinsights.io` |
| Logs ingestion | Data collection endpoint or DCR ingestion endpoint | `https://monitor.azure.com` |
| Logs query | `api.loganalytics.io` `api.loganalytics.azure.com` | `https://api.loganalytics.io` |
| Logs management | `management.azure.com` | `https://management.azure.com` |

On the Microsoft identity platform v2.0 endpoint, append `/.default` to the audience to form the scope, for example `https://monitor.azure.com/.default`.

In sovereign clouds, substitute the matching suffix. Logs ingestion uses `https://monitor.azure.cn` in Microsoft Azure operated by 21Vianet and `https://monitor.azure.us` in Azure Government.

To choose an identity and assign the role an API requires, see [Authenticate to Azure Monitor APIs](../logs/api/register-app-for-token).

## Azure Monitor APIs

These APIs are part of the Azure Resource Manager (ARM) control plane APIs for various Azure Monitor features. See the [Azure Monitor section](/en-us/rest/api/monitor/) of the Azure REST APIs documentation to find the latest API versions for these operation groups.

The endpoints for all of these Azure Monitor ARM APIs are under the `https://management.azure.com/` base URL, which is the standard endpoint for ARM APIs.

### Activity log

These Azure Monitor APIs retrieve and manage activity logs.

| Operation groups | Description |
| --- | --- |
| [Activity log(s)](/en-us/rest/api/monitor/activity-logs) | Get a list of event entries in the [activity log](data-sources). |
| [(Activity log) event categories](/en-us/rest/api/monitor/event-categories) | Lists the types of Activity Log Entries. |
| [Activity log profiles](/en-us/rest/api/monitor/log-profiles) | Operations to manage [activity log profiles](data-sources) so you can route activity log events to other locations. |
| [Activity log tenant events](/en-us/rest/api/monitor/tenant-activity-logs) | Gets the [Activity Log](data-sources) event entries for a specific tenant. |

### Alerts management and action groups

These Azure Monitor APIs create and manage alert rules, action groups, and alert processing rules.

| Operation groups | Description |
| --- | --- |
| [Action groups](/en-us/rest/api/monitor/action-groups) | Manages and lists [action groups](../alerts/action-groups). |
| [Activity log alerts](/en-us/rest/api/monitor/activity-log-alerts) | Manages and lists [activity log alert rules](../alerts/alerts-types#activity-log-alerts). |
| [Alert management](/en-us/rest/api/alerts-management/alerts/alerts) | Lists and updates [fired alerts](../alerts/alerts-overview). |
| [Alert processing rules](/en-us/rest/api/alerts-management/processing-rules/alert-processing-rules) | Manages and lists [alert processing rules](../alerts/alerts-processing-rules). |
| [Metric alert baseline](/en-us/rest/api/monitor/baselines) | List the metric baselines used in alert rules with [dynamic thresholds](../alerts/alerts-dynamic-thresholds). |
| [Metric alerts](/en-us/rest/api/monitor/metric-alerts) | Manages and lists [metric alert rules](../alerts/alerts-overview). |
| [Metric alerts status](/en-us/rest/api/monitor/metric-alerts-status) | Lists the status of [metric alert rules](../alerts/alerts-overview). |
| [Prometheus rule groups](/en-us/rest/api/alerts-management/prometheus-rule-groups/prometheus-rule-groups) | Manages and lists [Prometheus rule groups](../metrics/prometheus-rule-groups) (alert rules and recording rules). |
| [Scheduled query rules - 2023-03-15 (preview)](/en-us/rest/api/monitor/scheduled-query-rules?view=rest-monitor-2023-03-15-preview&amp;preserve-view=true) | Manages and lists [log search alert rules](../alerts/alerts-types#log-alerts). |
| [Scheduled query rules - 2018-04-16](/en-us/rest/api/monitor/scheduled-query-rules?view=rest-monitor-2018-04-16&amp;preserve-view=true) | Manages and lists [log search alert rules](../alerts/alerts-types#log-alerts). |
| [Scheduled query rules - 2021-08-01](/en-us/rest/api/monitor/scheduled-query-rules?view=rest-monitor-2021-08-01&amp;preserve-view=true) | Manages and lists [log search alert rules](../alerts/alerts-types#log-alerts). |
| Smart Detector alert rules | Manages and lists [smart detection alert rules](../alerts/alerts-types#smart-detection-alerts). |

### Autoscale

These Azure Monitor APIs manage autoscale settings and retrieve predictive metric data.

| Operation groups | Description |
| --- | --- |
| [Autoscale settings](/en-us/rest/api/monitor/autoscale-settings) | Operations to manage autoscale settings. |
| [Predictive metric](/en-us/rest/api/monitor/predictive-metric) | Retrieves predicted autoscale metric data. |

### Data collection

These Azure Monitor APIs manage data collection rules, data collection endpoints, and their associations.

| Operation groups | Description |
| --- | --- |
| [Data collection endpoints](/en-us/rest/api/monitor/data-collection-endpoints) | Create and manage a data collection endpoint and retrieve the data collection endpoints within a resource group or subscription. |
| [Data collection rule associations](/en-us/rest/api/monitor/data-collection-rule-associations) | Create and manage a data collection rule association and retrieve the data collection rule associations for a data collection endpoint, resource, or data collection rule. |
| [Data collection rules](/en-us/rest/api/monitor/data-collection-rules) | Create and manage a data collection rule and retrieve the data collection rules within a resource group or subscription. |

### Diagnostic settings

These Azure Monitor APIs manage diagnostic settings that control routing of metric data and diagnostic logs.

| Operation groups | Description |
| --- | --- |
| [Diagnostic settings](/en-us/rest/api/monitor/diagnostic-settings) | Operations to create, update, and retrieve the [diagnostic settings](data-sources) for a resource. Controls the routing of metric data and diagnostic logs. |
| [Diagnostic settings category](/en-us/rest/api/monitor/diagnostic-settings) | Relates to the [possible categories](../logs/resource-logs-schema) for a given resource. |
| [Management group diagnostic settings](/en-us/rest/api/monitor/management-group-diagnostic-settings) | Manage the management group diagnostic settings for a resource and retrieve the management group diagnostic settings list for a management group. |
| [Subscription diagnostic settings](/en-us/rest/api/monitor/subscription-diagnostic-settings) | Manage the subscription diagnostic settings for a resource and retrieve the subscription diagnostic settings list for a subscriptionId. |

### Resource metrics

These Azure Monitor APIs retrieve resource metric definitions, values, and manage Azure Monitor workspaces used for storing Prometheus metrics.

| Operation groups | Description |
| --- | --- |
| [Azure Monitor Workspaces](/en-us/rest/api/monitor/azure-monitor-workspaces) | Manage an Azure Monitor workspace and retrieve the Azure Monitor workspaces within a resource group or subscription. |
| Azure Monitor Workspace subscription settings (preview) | Manage the default Azure Monitor workspace associated with a subscription, which [Azure Monitor issues](../aiops/issues-how-to) requires. Current API version: `2025-06-03-preview`. A REST reference page isn't published yet for this preview operation group. |
| [Metric definitions](/en-us/rest/api/monitor/metric-definitions) | Lists the metric definitions available for the resource. That is, what [specific metrics](/en-us/azure/azure-monitor/reference/supported-metrics/metrics-index) can you collect. |
| [Metric namespaces](/en-us/rest/api/monitor/metric-namespaces) | Lists the metric namespaces. Most relevant when using [custom metrics](../metrics/metrics-custom-overview). |
| [Metrics Batch](/en-us/rest/api/monitor/metrics-batch) | List the metric values for multiple resources. This requires the `https://<region>.metrics.monitor.azure.com` endpoint. |
| [Metrics](/en-us/rest/api/monitor/metrics) | Lists the metric values for a resource you identify. |
| [Metrics – Custom](/en-us/rest/api/monitor/metrics-custom) | Post the metric values for a resource. |

### Related management APIs

These management APIs support related workflows in Azure Monitor and Azure Service Health.

| Operation groups | Description |
| --- | --- |
| [Advisor recommendation metadata](/en-us/rest/api/advisor/recommendation-metadata/list?view=rest-advisor-2025-01-01&amp;preserve-view=true) | Lists Azure Advisor recommendation metadata. Stable API version `2025-01-01` supports the `trackingIds/any` filter for Service Health retirement events. |
| [Resource Graph - Resources](/en-us/rest/api/azureresourcegraph/resourcegraph/resources/resources) | Query Azure resource and policy data. Omit `subscriptions` and `managementGroups` to use tenant scope, or specify one of those properties to restrict the query. |

## Azure Monitor health models APIs

These Azure Monitor health models APIs are part of the Azure Resource Manager (ARM) control plane and allow you to manage [health models](../health-models/overview) and retrieve entity health data.

API endpoint is `management.azure.com`.

| Operation groups | Description |
| --- | --- |
| [Authentication settings](/en-us/rest/api/health-models/authentication-settings) | Create, update, delete, and retrieve authentication settings for a health model. |
| [Discovery rules](/en-us/rest/api/health-models/discovery-rules) | Manage discovery rules that automatically add entities to a health model. |
| [Entities](/en-us/rest/api/health-models/entities) | Manage entities, retrieve health state and signal history, and submit health reports for externally evaluated signals. |
| [Health models](/en-us/rest/api/health-models/health-models) | Create, update, delete, and retrieve health models within a resource group or subscription. |
| [Operations](/en-us/rest/api/health-models/operations) | List the available operations for the health models resource provider. |
| [Relationships](/en-us/rest/api/health-models/relationships) | Manage relationships between entities in a health model. |
| [Signal definitions](/en-us/rest/api/health-models/signal-definitions) | Manage signal definitions used to evaluate entity health in a health model. |

## Application Insights APIs

These Application Insights APIs include both control plane APIs for managing Application Insights resources and data plane APIs for querying telemetry data. See the [Application Insights section](/en-us/rest/api/application-insights/) of the Azure REST APIs documentation for the latest API versions.

| Operation groups | Description |
| --- | --- |
| [Components](/en-us/rest/api/application-insights/components) | Enables you to manage components that contain Application Insights data. |
| [Data Access](../logs/api/overview) | Query Application Insights data. |
| [Events](/en-us/rest/api/application-insights/events) | Retrieve the data for a single event or multiple events by event type and retrieve the OData EDMX metadata for an application. |
| [Metadata](/en-us/rest/api/application-insights/metadata) | Retrieve and export metadata information for an Application Insights application. |
| [Metrics](/en-us/rest/api/application-insights/metrics) | Retrieve or export the metric data for an application and retrieve the metadata describing the available metrics for an application. |
| [Query](/en-us/rest/api/application-insights/query) | The Query operation group, which includes Execute and Get operations, enables running analytics queries on resources and retrieving the results, even for large data sets that require extended processing time. |
| [Web Tests](/en-us/rest/api/application-insights/web-tests) | Set up web tests to monitor a web endpoint's availability and responsiveness. |
| [Workbooks](/en-us/rest/api/application-insights/workbooks) | Manage Azure workbooks for an Application Insights component resource and retrieve workbooks within resource group or subscription by category. |

## Azure Monitor Logs APIs

These Azure Monitor Logs APIs have three distinct API groups for ingestion, querying and management.

### Logs ingestion

This is the Azure Monitor Logs data plane API to ingest data into a Log Analytics workspace.

API endpoint is either the data collection endpoint (DCE) or the DCR logs ingestion endpoint. For more information see [Logs ingestion API endpoints](../logs/logs-ingestion-api-overview#endpoint).

Scope is `https://monitor.azure.com/.default`.

| Operation groups | Description |
| --- | --- |
| [Upload](/en-us/rest/api/ingestion/upload) | Lets you send data to a Log Analytics workspace using either a [REST API call](../logs/logs-ingestion-api-overview#rest-api-call) or [client libraries](../logs/logs-ingestion-api-overview#client-libraries). |

### Logs query

These are the Azure Monitor Logs data plane APIs for querying data in your Log Analytics workspaces.

API endpoint is `api.loganalytics.azure.com`, with the legacy `api.loganalytics.io` still supported. The token audience stays `https://api.loganalytics.io` for both. See Authentication and token audiences.

| Operation groups | Description |
| --- | --- |
| [Query](/en-us/rest/api/logsquery/query) | Query Analytics table logs using the REST API. For more information, see the [Logs query API overview](../logs/api/overview). |
| [Search](../logs/basic-logs-query?tabs=rest#run-a-query-that-includes-basic-or-auxiliary-tables) | Query Auxiliary / Lake or Basic table logs using the REST API. For more information, see [Run a query on a Basic or Auxiliary table](../logs/basic-logs-query?tabs=rest#run-a-query-that-includes-basic-or-auxiliary-tables) |
| [Metadata](/en-us/rest/api/logsquery/metadata) | Retrieve metadata information for a Log Analytics workspace, including table schemas and functions. |

### Logs export jobs

Export jobs use the Log Analytics data-plane endpoint, `https://api.loganalytics.io` or `https://api.loganalytics.azure.com`.

Note

The published preview examples use API version `2025-06-01-preview` and the lowercase `/v2/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}` route.

| Operation groups | Description |
| --- | --- |
| [Export jobs (preview)](../logs/export-job#create-an-export-job) | Create an on-demand export with `/export`, retrieve its `/status`, `/cancel` a job, or `/retry` failed work. See the article for request and response examples. |

### Logs management

These Azure Monitor Logs APIs are part of the Azure Resource Manager (ARM) control plane and allow you to create, update, delete, and retrieve Log Analytics workspaces and related resources such as clusters, data export rules, and linked services.

API endpoint is `management.azure.com`.

| Operation groups | Description |
| --- | --- |
| [Available service tiers](/en-us/rest/api/loganalytics/available-service-tiers) | Retrieve the available service tiers for a Log Analytics workspace. |
| [Clusters](/en-us/rest/api/loganalytics/clusters) | Manage Log Analytics clusters. |
| [Data export rules](/en-us/rest/api/loganalytics/data-exports) | Manage data export rules that continuously send data from selected tables in a Log Analytics workspace to an Azure Storage account or Event Hubs. |
| [Data Sources](/en-us/rest/api/loganalytics/data-sources) | Create or update data sources. |
| [Deleted workspaces](/en-us/rest/api/loganalytics/deleted-workspaces) | Retrieve the recently deleted workspaces within a subscription or resource group. |
| [Gateways](/en-us/rest/api/loganalytics/gateways) | Delete a Log Analytics gateway. |
| [Intelligence Packs](/en-us/rest/api/loganalytics/intelligence-packs) | Enable or disable an intelligence pack for a Log Analytics workspace or retrieve all intelligence packs for a Log Analytics workspace. |
| [Linked Services](/en-us/rest/api/loganalytics/linked-services) | Create or update linked services. |
| [Linked Storage Accounts](/en-us/rest/api/loganalytics/linked-storage-accounts) | Manage a link relation between a workspace and storage accounts and retrieve all linked storage accounts associated with a workspace. |
| [Management Groups](/en-us/rest/api/loganalytics/management-groups) | Retrieve all management groups connected to a Log Analytics workspace. |
| [Operation Statuses](/en-us/rest/api/loganalytics/operation-statuses) | Retrieve the status of a long running asynchronous operation. |
| [Operations](/en-us/rest/api/loganalytics/operations) | Retrieve all of the available OperationalInsights Rest API operations. |
| [Query pack queries](/en-us/rest/api/monitor/query-pack-queries) | Manage a query defined within a Log Analytics QueryPack and retrieve or search the list of queries defined within a Log Analytics QueryPack. |
| [Query packs](/en-us/rest/api/monitor/query-packs) | Manage a Log Analytics QueryPack including updating its tags and retrieve a list of all Log Analytics QueryPacks within a subscription or resource group. |
| [Saved Searches](/en-us/rest/api/loganalytics/saved-searches) | Create or update saved searches. |
| [Search job](/en-us/rest/api/loganalytics/tables) | A search job creates a special search table with a query. For more information, see [Run Search Jobs](../logs/search-jobs?tabs=rest#run-a-search-job). |
| [Storage Insights](/en-us/rest/api/loganalytics/storage-insights) | Create or update storage insights. |
| [Summary rules](/en-us/rest/api/loganalytics/summary-logs) | Create, update, start, stop, delete, and retry summary rules that aggregate log data in a Log Analytics workspace. |
| [Tables](/en-us/rest/api/loganalytics/tables) | Manage Log Analytics workspace tables. |
| [Workspace purge](/en-us/rest/api/loganalytics/workspace-purge) | Retrieve the status of an ongoing purge operation or purge the data in a Log Analytics workspace. |
| [Workspace schema](/en-us/rest/api/loganalytics/schema) | Retrieves the schema for a Log Analytics workspace. |
| [Workspace shared keys](/en-us/rest/api/loganalytics/shared-keys) | Retrieve or regenerate the shared keys for a Log Analytics workspace. |
| [Workspace usages](/en-us/rest/api/loganalytics/usages) | Retrieve the usage metrics for a Log Analytics workspace. |
| [Workspaces](/en-us/rest/api/loganalytics/workspaces) | Manage Log Analytics workspaces. |
| [Alerts Version (legacy)](../alerts/alerts-log-api-switch) | Documents the legacy `PUT` migration and `GET` status operations on `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/alertsversion`, using historical API version `2017-04-26-preview`. |

## Resource Manager deployments

Use the Azure Resource Manager deployment APIs to deploy [sample templates for Azure Monitor](resource-manager-samples). These APIs use the `https://management.azure.com/` endpoint and the `Microsoft.Resources` resource provider.

| Operation groups | Description |
| --- | --- |
| [Deployments](/en-us/rest/api/resources/deployments) | Deploy resources to a resource group by using [Deployments - Create Or Update](/en-us/rest/api/resources/deployments/create-or-update). API version: `2025-04-01`. |

## Related resource management APIs

These Azure Resource Manager control-plane APIs support workspace moves and subscription checks. They use the `https://management.azure.com/` endpoint.

| Operation groups | Description |
| --- | --- |
| [Resources](/en-us/rest/api/resources/resources) | Delete resources with [Resources - Delete](/en-us/rest/api/resources/resources/delete), or move them between resource groups or subscriptions with [Resources - Move Resources](/en-us/rest/api/resources/resources/move-resources). |
| [Subscriptions](/en-us/rest/api/resources/subscriptions) | Retrieve subscription details, including the Microsoft Entra tenant ID. |

## Retired and deprecated APIs

The following APIs have been retired or are scheduled for retirement. They're listed here for reference. See the linked documentation for migration guidance.

| Operation groups | Description |
| --- | --- |
| [Alerts (classic) rule incidents](/en-us/rest/api/monitor/alert-rule-incidents) | [Retired in 2019](/en-us/previous-versions/azure/azure-monitor/alerts/monitoring-classic-retirement) in the public cloud. Older classic alerts functions. Gets an incident associated to a [classic metric alert rule](/en-us/previous-versions/azure/azure-monitor/alerts/alerts-classic.overview). When an alert rule fires because the threshold is crossed in the up or down direction, an incident is created and an entry added to the [Activity Log](data-sources). |
| [Alert (classic) rules](/en-us/previous-versions/azure/azure-monitor/alerts/alerts-classic.overview) | [Being retired in 2019](/en-us/previous-versions/azure/azure-monitor/alerts/monitoring-classic-retirement) in the public cloud. Provides operations for managing [classic alert](/en-us/previous-versions/azure/azure-monitor/alerts/alerts-classic.overview) rules. |
| [HTTP Data Collector API](../logs/custom-logs-migrate) | Support has ended for the legacy HTTP Data Collector API. Use this reference to migrate to the Logs ingestion API. |
| [Logs query API batch operator](../logs/api/migrate-batch-and-beta#split-batch-queries-into-single-queries) [Logs query API beta version](../logs/api/migrate-batch-and-beta#change-beta-path-to-v1) | This operation and version of the Logs query API is deprecated. See [Migrate from Logs query batch and beta](../logs/api/migrate-batch-and-beta) for timelines. |
