---
source: https://learn.microsoft.com/azure/azure-monitor/reference/tables/linuxauditlog
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "lf+eE1i+JV2Hfe08t71uMVQyI5M="
last_modified: Mon, 14 Dec 2026 19:20:23 GMT
learn_updated_at: 2026-07-28T17:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/linuxauditlog
sha256: 468c525681c60bc005ce03096ad88023d65f06f94fa799f7ccd313549944bd66
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Logs reference - LinuxAuditLog - Azure Monitor

## Table attributes

| Attribute | Value |
| --- | --- |
| **Resource types** | - |
| **Categories** | Security |
| **Solutions** | Security, SecurityInsights |
| **Basic** table support | No |
| **Auxiliary / Lake** table support | No |
| **DCR workspace transformation** support | Yes |
| **Ingestion API** support | No |
| **Sample Queries** | - |

## Columns

| Column | Type | Description |
| --- | --- | --- |
| a0 | string |  |
| a1 | string |  |
| a2 | string |  |
| a3 | string |  |
| a4 | string |  |
| a5 | string |  |
| a6 | string |  |
| a7 | string |  |
| a8 | string |  |
| a9 | string |  |
| acct | string |  |
| addr | string |  |
| arch | string |  |
| argc | long |  |
| audit\_user | string |  |
| AuditID | string |  |
| auid | long |  |
| \_BilledSize | real | The record size in bytes |
| cmd | string |  |
| comm | string |  |
| Computer | string |  |
| ComputerEnvironment | string |  |
| cwd | string |  |
| data | string |  |
| effective\_group | string |  |
| effective\_user | string |  |
| egid | long |  |
| euid | long |  |
| exe | string |  |
| exit | string |  |
| ExternalAgentIp | string |  |
| family | string |  |
| filetype | string |  |
| gid | long |  |
| group | string |  |
| hostname | string |  |
| icmptype | string |  |
| \_IsBillable | string | Specifies whether ingesting the data is billable. When \_IsBillable is `false` ingestion isn't billed to your Azure account |
| key | string |  |
| ManagementGroup | string |  |
| ManagementGroupName | string |  |
| name | string |  |
| node | string |  |
| op | string |  |
| path | string |  |
| pid | long |  |
| ppid | long |  |
| RawRecord | string |  |
| RecordType | string |  |
| res | string |  |
| ResourceId | string |  |
| \_ResourceId | string | A unique identifier for the resource that the record is associated with |
| result | string |  |
| SerialNumber | string |  |
| ses | long |  |
| SourceComputerId | string |  |
| \_SubscriptionId | string | A unique identifier for the subscription that the record is associated with |
| success | string |  |
| syscall | string |  |
| terminal | string |  |
| TimeGenerated | datetime |  |
| TimeUploaded | datetime |  |
| tty | string |  |
| Type | string | The name of the table |
| uid | long |  |
| user | string |  |
| vm | string |  |
