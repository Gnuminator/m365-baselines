---
source: https://learn.microsoft.com/azure/azure-monitor/reference/tables/updatesummary
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "guBNu9u98YEyovCueYaTMcv1cdA="
last_modified: Mon, 14 Dec 2026 19:19:46 GMT
learn_updated_at: 2026-07-28T17:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/updatesummary
sha256: eae9ef329e5a81a8e89fae20b80fcb1cef005bf2a14eede5f2d9e8ddd576c26e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Logs reference - UpdateSummary - Azure Monitor

Summary for each update schedule run. Includes information such as how many updates were not installed.

## Table attributes

| Attribute | Value |
| --- | --- |
| **Resource types** | microsoft.compute/virtualmachines, microsoft.conenctedvmwarevsphere/virtualmachines, microsoft.azurestackhci/virtualmachines, microsoft.scvmm/virtualmachines, microsoft.compute/virtualmachinescalesets, microsoft.automation/automationaccounts |
| **Categories** | Virtual Machines |
| **Solutions** | Security, SecurityCenter, SecurityCenterFree, Updates |
| **Basic** table support | No |
| **Auxiliary / Lake** table support | No |
| **DCR workspace transformation** support | Yes |
| **Ingestion API** support | No |
| **Sample Queries** | [Yes](/en-us/azure/azure-monitor/reference/queries/updatesummary) |

## Columns

| Column | Type | Description |
| --- | --- | --- |
| \_BilledSize | real | The record size in bytes |
| Computer | string |  |
| ComputerEnvironment | string |  |
| CriticalUpdatesMissing | int |  |
| \_IsBillable | string | Specifies whether ingesting the data is billable. When \_IsBillable is `false` ingestion isn't billed to your Azure account |
| ManagementGroupName | string |  |
| NETRuntimeVersion | string |  |
| OldestMissingSecurityUpdateBucket | string |  |
| OldestMissingSecurityUpdateInDays | int |  |
| OsVersion | string |  |
| OtherUpdatesMissing | int |  |
| Resource | string |  |
| ResourceGroup | string |  |
| ResourceId | string |  |
| \_ResourceId | string | A unique identifier for the resource that the record is associated with |
| ResourceProvider | string |  |
| ResourceType | string |  |
| RestartPending | bool |  |
| SecurityUpdatesMissing | int |  |
| SourceComputerId | string |  |
| SourceSystem | string | The type of agent the event was collected by. For example, `OpsManager` for Windows agent, either direct connect or Operations Manager, `Linux` for all Linux agents, or `Azure` for Azure Diagnostics |
| SubscriptionId | string |  |
| \_SubscriptionId | string | A unique identifier for the subscription that the record is associated with |
| TimeGenerated | datetime |  |
| TotalUpdatesMissing | int |  |
| Type | string | The name of the table |
| VMUUID | string |  |
| WindowsUpdateAgentVersion | string |  |
| WindowsUpdateSetting | string |  |
| WSUSServer | string |  |
