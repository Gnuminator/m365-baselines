---
source: https://learn.microsoft.com/azure/azure-monitor/reference/tables/securitybaseline
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "kDYShkrO0qIZXFlgvmDoH0xOlRc="
last_modified: Mon, 14 Dec 2026 19:19:45 GMT
learn_updated_at: 2026-07-28T17:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/securitybaseline
sha256: 4b018388e20ff45e082f24bfddc64ebef766379cf0664735b51dffa977daa9a6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Logs reference - SecurityBaseline - Azure Monitor

## Table attributes

| Attribute | Value |
| --- | --- |
| **Resource types** | microsoft.compute/virtualmachines, microsoft.conenctedvmwarevsphere/virtualmachines, microsoft.azurestackhci/virtualmachines, microsoft.scvmm/virtualmachines, microsoft.compute/virtualmachinescalesets |
| **Categories** | Security |
| **Solutions** | Security, SecurityCenter, SecurityCenterFree |
| **Basic** table support | No |
| **Auxiliary / Lake** table support | No |
| **DCR workspace transformation** support | Yes |
| **Ingestion API** support | No |
| **Sample Queries** | - |

## Columns

| Column | Type | Description |
| --- | --- | --- |
| ActualResult | string |  |
| AnalyzeOperation | string |  |
| AnalyzeResult | string |  |
| AssessmentId | string |  |
| AzId | string |  |
| BaselineRuleType | string |  |
| BaselineType | string |  |
| \_BilledSize | real | The record size in bytes |
| CceId | string |  |
| Computer | string |  |
| ComputerEnvironment | string |  |
| Description | string |  |
| ExpectedResult | string |  |
| \_IsBillable | string | Specifies whether ingesting the data is billable. When \_IsBillable is `false` ingestion isn't billed to your Azure account |
| ManagementGroupName | string |  |
| OSName | string |  |
| Resource | string |  |
| ResourceGroup | string |  |
| ResourceId | string |  |
| \_ResourceId | string | A unique identifier for the resource that the record is associated with |
| ResourceProvider | string |  |
| ResourceType | string |  |
| RuleSetting | string |  |
| RuleSeverity | string |  |
| SitePath | string |  |
| SourceComputerId | string |  |
| SourceSystem | string | The type of agent the event was collected by. For example, `OpsManager` for Windows agent, either direct connect or Operations Manager, `Linux` for all Linux agents, or `Azure` for Azure Diagnostics |
| SubscriptionId | string |  |
| \_SubscriptionId | string | A unique identifier for the subscription that the record is associated with |
| TimeGenerated | datetime |  |
| Type | string | The name of the table |
