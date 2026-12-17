---
source: https://learn.microsoft.com/azure/azure-monitor/reference/tables/update
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "X0DhZSGYS7uLGv91MvqERnOIboQ="
last_modified: Mon, 14 Dec 2026 19:19:45 GMT
learn_updated_at: 2026-07-28T17:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/update
sha256: 926cb4ab5c41ca413a52b56d06ffb80f86da7b3ccef549a984e3d842231650ee
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Logs reference - Update - Azure Monitor

Details for update schedule run. Includes information such as which updates where available and which were installed.

## Table attributes

| Attribute | Value |
| --- | --- |
| **Resource types** | microsoft.compute/virtualmachines, microsoft.conenctedvmwarevsphere/virtualmachines, microsoft.azurestackhci/virtualmachines, microsoft.scvmm/virtualmachines, microsoft.compute/virtualmachinescalesets, microsoft.automation/automationaccounts |
| **Categories** | IT & Management Tools, Security |
| **Solutions** | Security, SecurityCenter, SecurityCenterFree, Updates |
| **Basic** table support | No |
| **Auxiliary / Lake** table support | No |
| **DCR workspace transformation** support | Yes |
| **Ingestion API** support | No |
| **Sample Queries** | [Yes](/en-us/azure/azure-monitor/reference/queries/update) |

## Columns

| Column | Type | Description |
| --- | --- | --- |
| ApprovalSource | string |  |
| Approved | bool |  |
| \_BilledSize | real | The record size in bytes |
| BulletinID | string |  |
| BulletinUrl | string |  |
| Classification | string |  |
| Computer | string |  |
| ComputerEnvironment | string |  |
| CVENumbers | string |  |
| InstallTimeAvailable | bool |  |
| InstallTimeDeviationRangeSeconds | real |  |
| InstallTimePredictionSeconds | real |  |
| \_IsBillable | string | Specifies whether ingesting the data is billable. When \_IsBillable is `false` ingestion isn't billed to your Azure account |
| KBID | string |  |
| ManagementGroupName | string |  |
| MSRCBulletinID | string |  |
| MSRCSeverity | string |  |
| Optional | bool |  |
| OSFullName | string |  |
| OSName | string |  |
| OSType | string |  |
| OSVersion | string |  |
| PackageRepository | string |  |
| PackageSeverity | string |  |
| Product | string |  |
| ProductArch | string |  |
| ProductVersion | string |  |
| PublishedDate | datetime |  |
| RebootBehavior | string |  |
| Resource | string |  |
| ResourceGroup | string |  |
| ResourceId | string |  |
| \_ResourceId | string | A unique identifier for the resource that the record is associated with |
| ResourceProvider | string |  |
| ResourceType | string |  |
| RevisionNumber | string |  |
| SourceComputerId | string |  |
| SourceSystem | string | The type of agent the event was collected by. For example, `OpsManager` for Windows agent, either direct connect or Operations Manager, `Linux` for all Linux agents, or `Azure` for Azure Diagnostics |
| SubscriptionId | string |  |
| \_SubscriptionId | string | A unique identifier for the subscription that the record is associated with |
| TimeGenerated | datetime |  |
| Title | string |  |
| Type | string | The name of the table |
| UpdateID | string |  |
| UpdateState | string |  |
| VMUUID | string |  |
