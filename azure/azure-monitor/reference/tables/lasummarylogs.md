---
source: https://learn.microsoft.com/azure/azure-monitor/reference/tables/lasummarylogs
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "94B8Zss4kSevEMYFzwwtjcgpZXk="
last_modified: Mon, 14 Dec 2026 19:20:23 GMT
learn_updated_at: 2026-07-28T17:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/lasummarylogs
sha256: 80c7184bf4608b8d52ab983cc1527a2c30f22d50edb59d0c47f74ea98df2c510
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Logs reference - LASummaryLogs - Azure Monitor

Provides Summary logs rules execution details, including run status, duration and errors. Can be used to view bins executions statuses, identify rules that take a long time to complete, and failures that could be optimized in query, or shorted bin time.

## Table attributes

| Attribute | Value |
| --- | --- |
| **Resource types** | microsoft.operationalinsights/workspaces |
| **Categories** | Azure Resources |
| **Solutions** | LogManagement |
| **Basic** table support | Yes |
| **Auxiliary / Lake** table support | No |
| **DCR workspace transformation** support | Yes |
| **Ingestion API** support | No |
| **Sample Queries** | [Yes](/en-us/azure/azure-monitor/reference/queries/lasummarylogs) |

## Columns

| Column | Type | Description |
| --- | --- | --- |
| \_BilledSize | real | The record size in bytes |
| BinSize | int | The time ranges summarization is performed in minutes. For example, when bin is 60, summarization is performed every 60 minutes. |
| BinStartTime | datetime | The bin start time (UTC). For example, value can be 2023-01-01T2:00:00.000Z for bin processed between 2:00 - 3:00. |
| \_IsBillable | string | Specifies whether ingesting the data is billable. When \_IsBillable is `false` ingestion isn't billed to your Azure account |
| Message | string | An error message when applicable. |
| QueryDurationMs | long | The execution duration in milliseconds. |
| \_ResourceId | string | A unique identifier for the resource that the record is associated with |
| ResultsRecordCount | long | The number of records returned in aggregation. |
| RuleLastModifiedTime | datetime | The time the rule last modified. Can be used to reason changes in results, duration, etc. |
| RuleName | string | The rule name. |
| SourceSystem | string | The type of agent the event was collected by. For example, `OpsManager` for Windows agent, either direct connect or Operations Manager, `Linux` for all Linux agents, or `Azure` for Azure Diagnostics |
| Status | string | The bin execution status. Can be Started, Succeeded or Failed. |
| \_SubscriptionId | string | A unique identifier for the subscription that the record is associated with |
| TenantId | string | The Log Analytics workspace ID |
| TimeGenerated | datetime | The bin execution start time (UTC). It represents the time bin processing started, and decoupled from bin time range. For example, TimeGenerated can be 2023-01-01T3:05:10.123Z when processing hourly bin between 2:00 - 3:00. |
| Type | string | The name of the table |
