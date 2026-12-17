---
source: https://learn.microsoft.com/azure/azure-monitor/reference/tables/protectionstatus
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "3ECMbj9T8HE9nIj53gATljwPayM="
last_modified: Mon, 14 Dec 2026 19:19:46 GMT
learn_updated_at: 2026-07-28T17:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/protectionstatus
sha256: 6f0e311b465576451ed4082eba5c66a8c7e1539224e17516416754bb2af88415
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Logs reference - ProtectionStatus - Azure Monitor

Antimalware installation info and security health status of the machine:

## Table attributes

| Attribute | Value |
| --- | --- |
| **Resource types** | microsoft.compute/virtualmachines, microsoft.conenctedvmwarevsphere/virtualmachines, microsoft.azurestackhci/virtualmachines, microsoft.scvmm/virtualmachines, microsoft.compute/virtualmachinescalesets |
| **Categories** | Security |
| **Solutions** | AntiMalware, Security, SecurityCenter, SecurityCenterFree |
| **Basic** table support | No |
| **Auxiliary / Lake** table support | No |
| **DCR workspace transformation** support | Yes |
| **Ingestion API** support | No |
| **Sample Queries** | [Yes](/en-us/azure/azure-monitor/reference/queries/protectionstatus) |

## Columns

| Column | Type | Description |
| --- | --- | --- |
| AMProductVersion | string |  |
| \_BilledSize | real | The record size in bytes |
| Computer | string |  |
| ComputerEnvironment | string |  |
| ComputerIP\_Hidden | string |  |
| DetectionId | string |  |
| DeviceName | string |  |
| \_IsBillable | string | Specifies whether ingesting the data is billable. When \_IsBillable is `false` ingestion isn't billed to your Azure account |
| ManagementGroupName | string |  |
| OSName | string |  |
| ProtectionStatus | string |  |
| ProtectionStatusDetails | string |  |
| ProtectionStatusRank | int |  |
| Resource | string |  |
| ResourceGroup | string |  |
| ResourceId | string |  |
| \_ResourceId | string | A unique identifier for the resource that the record is associated with |
| ResourceProvider | string |  |
| ResourceType | string |  |
| ScanDate | datetime |  |
| SignatureVersion | string |  |
| SourceComputerId | string |  |
| SourceSystem | string | The type of agent the event was collected by. For example, `OpsManager` for Windows agent, either direct connect or Operations Manager, `Linux` for all Linux agents, or `Azure` for Azure Diagnostics |
| SubscriptionId | string |  |
| \_SubscriptionId | string | A unique identifier for the subscription that the record is associated with |
| TenantId | string | The Log Analytics workspace ID |
| Threat | string |  |
| ThreatStatus | string |  |
| ThreatStatusDetails | string |  |
| ThreatStatusRank | int |  |
| TimeGenerated | datetime |  |
| Type | string | The name of the table |
| TypeofProtection | string |  |
| VMUUID | string |  |
