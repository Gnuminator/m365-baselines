---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-errors
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "URVol15nj1zooixQS8S9ZrjViGs="
last_modified: Mon, 14 Dec 2026 11:07:07 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-errors
sha256: 426759cb14fdebd08b2aed81e899715e59ed3ae11c87c45a4c0095ff6ad99748
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Handle errors in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

Advanced hunting displays errors to notify you about syntax mistakes and whenever queries reach [predefined quotas and usage parameters](advanced-hunting-limits). Use the following table to resolve or avoid errors.

| Error type | Cause | Resolution | Error message examples |
| --- | --- | --- | --- |
| Syntax errors | The query contained unrecognized names, including references to nonexistent operators, columns, functions, or tables. | Ensure references to [Kusto operators and functions](/en-us/azure/data-explorer/kusto/query/) are correct. Check [the schema](advanced-hunting-schema-tables) for the correct advanced hunting columns, functions, and tables. Enclose variable strings in quotes so they're recognized. While writing your queries, use the autocomplete suggestions from IntelliSense. | `A recognition error occurred.` |
| Semantic errors | While the query uses valid operator, column, function, or table names, there were errors in its structure and resulting logic. In some cases, advanced hunting identifies the specific operator that caused the error. | Check for errors in the structure of query. Refer to [Kusto documentation](/en-us/azure/data-explorer/kusto/query/) for guidance. While writing your queries, use the autocomplete suggestions from IntelliSense. | `'project' operator: Failed to resolve scalar expression named 'x'` |
| Timeouts | A query can only run within a [limited period before timing out](advanced-hunting-limits). This error can happen more frequently when running complex queries. | [Optimize the query](advanced-hunting-best-practices) | `Query exceeded the timeout period.` |
| CPU throttling | Queries in the same tenant exceeded the [CPU resources](advanced-hunting-limits) that were allocated based on tenant size. | The service checks CPU resource usage every 15 minutes and daily and displays warnings after usage exceeds 10% of the allocated quota. If you reach 100% utilization, the service blocks queries until after the next daily or 15-minute cycle. [Optimize your queries to avoid hitting CPU quotas](advanced-hunting-best-practices) | `You have exceeded processing resources allocated to this tenant. You can run queries again in <duration>.` |
| Excessive resource consumption | The query consumed excessive amounts of resources and was stopped from completing. In some cases, advanced hunting identifies the specific operator that wasn't optimized. | [Optimize the query](advanced-hunting-best-practices) | -`Query stopped due to excessive resource consumption.` -`Query stopped. Adjust use of the <operator name> operator to avoid excessive resource consumption.` |
| Query size exceeded | An unscoped `search` or `union` query spans all tables in the schema (both Microsoft Defender and Microsoft Sentinel Log analytics), which could cause the internal request to exceed Kusto's size limits. This issue is more likely in environments with a large number of tables. | Scope the operator to specific tables using. For example, instead of `search "email"`, use `search in (EmailEvents, EmailAttachmentInfo, IdentityInfo) "email"`. [Optimize your advanced hunting queries](advanced-hunting-best-practices) | `The query cannot run because it exceeds the allowed size limit when processed. ` |
| Unknown errors | The query failed because of an unknown reason. | Try running the query again. Contact Microsoft through the portal if queries continue to return unknown errors. | `An unexpected error occurred during query execution. Please try again in a few minutes.` |
