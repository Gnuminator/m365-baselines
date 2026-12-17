---
source: https://learn.microsoft.com/azure/azure-monitor/reference/tables/securitydetection
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "8fqaot+/bmA/eKnTdoIGqsZhBrE="
last_modified: Mon, 14 Dec 2026 19:20:32 GMT
learn_updated_at: 2026-07-28T17:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/securitydetection
sha256: 1922f109482948cbd7cdbdfa6f57805594524aad41194fb777794cda30e0ca87
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Logs reference - SecurityDetection - Azure Monitor

## Table attributes

| Attribute | Value |
| --- | --- |
| **Resource types** | - |
| **Categories** | Security |
| **Solutions** | Security |
| **Basic** table support | No |
| **Auxiliary / Lake** table support | No |
| **DCR workspace transformation** support | Yes |
| **Ingestion API** support | No |
| **Sample Queries** | - |

## Columns

| Column | Type | Description |
| --- | --- | --- |
| AccountsSeen | int |  |
| AlertSeverity | string |  |
| AlertTitle | string |  |
| AssociatedResource | string |  |
| \_BilledSize | real | The record size in bytes |
| ChildProcess | string |  |
| CommandLine | string |  |
| Computer | string |  |
| Description | string |  |
| DetectionID | string |  |
| Duration | string |  |
| ExtendedProperties | string |  |
| FailedAttempts | int |  |
| FullPath | string |  |
| InvalidAccountsSeen | int |  |
| \_IsBillable | string | Specifies whether ingesting the data is billable. When \_IsBillable is `false` ingestion isn't billed to your Azure account |
| IsFirstParty | bool |  |
| LogChannel | string |  |
| OccuringDatacenter | string |  |
| OriginalSeverity | string |  |
| ParentProcess | string |  |
| ProcessName | string |  |
| Provider | string |  |
| RemediationSteps | string |  |
| ReportingSystem | string |  |
| \_ResourceId | string | A unique identifier for the resource that the record is associated with |
| ServiceId | string |  |
| SubjectDomainName | string |  |
| SubjectUserName | string |  |
| SubscriptionId | string |  |
| \_SubscriptionId | string | A unique identifier for the subscription that the record is associated with |
| SuccessfulLogins | int |  |
| SuspiciousProcess | string |  |
| TimeGenerated | datetime |  |
| Type | string | The name of the table |
| ValidAccountsSeen | int |  |
