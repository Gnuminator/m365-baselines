---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-graphapiauditevents-table
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "fbgoUXLUU6zYG7kKUf8f6TZZvOw="
last_modified: Sat, 05 Dec 2026 09:23:31 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-graphapiauditevents-table
sha256: 0e90a03ae1a89be9595a723e54b1d86b0d4a5ae3c0c5e8e012d3da328ec13dc6
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# GraphAPIAuditEvents table in the advanced hunting schema - Microsoft Defender XDR

The `GraphAPIAuditEvents` table in the [advanced hunting](advanced-hunting-overview) schema contains information about Microsoft Entra ID API requests made to Microsoft Graph API for resources in the tenant. Use this reference to construct queries that return information from this table.

For information on other tables in the advanced hunting schema, [see the advanced hunting reference](advanced-hunting-schema-tables).

| Column name | Data type | Description |
| --- | --- | --- |
| `IdentityProvider` | `string` | Identity provider that authenticated the subject of the token |
| `ApiVersion` | `string` | The API version of the event |
| `ApplicationId` | `string` | Unique identifier for the application |
| `ClientRequestId` | `string` | Identifier for the client request sent; if none is available, the operation identifier is used instead |
| `OperationId` | `string` | Identifier for a batch of requests; the same identifier is used for all requests in a batch but if requests are non-batched, the identifier is unique per request |
| `AccountObjectId` | `string` | Unique identifier for the account making the request |
| `Location` | `string` | Name of the region that served the request |
| `RequestDuration` | `string` | Duration of the request in milliseconds |
| `RequestMethod` | `string` | HTTP method of the request |
| `Timestamp` | `datetime` | Date and time when the request was recorded |
| `ResponseStatusCode` | `string` | HTTP response status code for the request |
| `Scopes` | `string` | Scopes in token claims |
| `EntityType` | `string` | Type of object, such as a file, a process, a device, or a user |
| `ReportId` | `string` | Unique identifier for the event |
| `RequestUri` | `string` | Uniform resource identifier (URI) of the request |
| `UniqueTokenIdentifier` | `string` | Unique identifier embedded in every access token and ID token that were issued |
| `RequestId` | `string` | Unique identifier of the request |
| `IpAddress` | `string` | IP address from which the request was made |
| `ServicePrincipalId` | `string` | Unique identifier of the service principal that performed the action |
| `TargetWorkload` | `string` | Target workload, such as Microsoft Exchange or Microsoft SharePoint, to which the API call was made |
| `ResponseSize` | `long` | Size of the response in bytes |
| `TenantId` | `string` | Unique identifier representing the organization's instance of Microsoft Entra ID |
| `Type` | `string` | Name of the table |
| `SourceSystem` | `string` | Source system for the record |
| `TimeGenerated` | `datetime` | Date and time when the record was generated |
