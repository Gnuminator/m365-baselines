---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-cloudauditevents-table
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "cSexpuJmzOH3fjB7Yxc9L/PNrUs="
last_modified: Sat, 05 Dec 2026 09:23:24 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudauditevents-table
sha256: 8698f56ce344a8f28eb7c2050c2d5e12afe0901632498f3a268776767a4fb23c
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# CloudAuditEvents table in the advanced hunting schema - Microsoft Defender XDR

The `CloudAuditEvents` table in the [advanced hunting](advanced-hunting-overview) schema contains information about cloud audit events for various cloud platforms protected by the organization's [Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/concept-integration-365#advanced-hunting-in-xdr). Use this reference to construct queries that return information from this table.

This advanced hunting table is populated by records from Microsoft Defender for Cloud. If your organization doesn't have Microsoft Defender for Cloud, queries that use the table aren’t going to work or return any results. For more information about prerequisites in integrating Defender for Cloud with Defender, read [Microsoft Defender integration](/en-us/azure/defender-for-cloud/concept-integration-365).

For information on other tables in the advanced hunting schema, [see the advanced hunting reference](advanced-hunting-schema-tables).

| Column name | Data type | Description |
| --- | --- | --- |
| `Timestamp` | `datetime` | Date and time when the event was recorded |
| `ReportId` | `string` | Unique identifier for the event |
| `DataSource` | `string` | Data source for the cloud audit events, can be GCP (for Google Cloud Platform), AWS (for Amazon Web Services), Azure (for Azure Resource Manager), Kubernetes Audit (for Kubernetes), or other cloud platforms |
| `ActionType` | `string` | Type of activity that triggered the event, can be: Unknown, Create, Read, Update, Delete, Other |
| `OperationName` | `string` | Audit event operation name as it appears in the record, usually includes both resource type and operation |
| `ResourceId` | `string` | Unique identifier of the cloud resource accessed |
| `IPAddress` | `string` | The client IP address used to access the cloud resource or control plane |
| `IsAnonymousProxy` | `boolean` | Indicates whether the IP address belongs to a known anonymous proxy (1) or no (0) |
| `CountryCode` | `string` | Two-letter code indicating the country where the client IP address is geolocated |
| `City` | `string` | City where the client IP address is geolocated |
| `Isp` | `string` | Internet service provider (ISP) associated with the IP address |
| `UserAgent` | `string` | User agent information from the web browser or other client application |
| `RawEventData` | `dynamic` | Full raw event information from the data source in JSON format |
| `AdditionalFields` | `dynamic` | Additional information about the audit event |

## Sample query

To get a sample list of VM creation commands performed in the last seven days:

```kusto
CloudAuditEvents
| where Timestamp > ago(7d)
| where OperationName startswith "Microsoft.Compute/virtualMachines/write"
| extend Status = RawEventData["status"], SubStatus = RawEventData["subStatus"]
| sample 10
```
