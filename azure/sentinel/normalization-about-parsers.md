---
source: https://learn.microsoft.com/azure/sentinel/normalization-about-parsers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XDTyWDUutLOyI2SBijzXahkl1So="
last_modified: Fri, 11 Dec 2026 10:50:13 GMT
learn_updated_at: 2026-12-11T08:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/normalization-about-parsers
sha256: 8e470507d3e62c9412aedbbfda118a0496e9d5a14307768f3531977ac7d869cc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Query normalized data with ASIM

Use Advanced Security Information Model (ASIM) parsers instead of table names in your Microsoft Sentinel queries to view data in a normalized format and to include all data relevant to the schema in your query. Refer to the table below to find the relevant parser for each schema. These functions can combine query-time results with data already normalized into native ASIM tabless.

## Unifying parsers

When using ASIM in your queries, use **unifying parsers** to combine all sources, normalized to the same schema, and query them using normalized fields. The unifying parser name is `_Im_<schema>`, where `<schema>` stands for the specific schema it serves.

For example, the following query uses the built-in unifying DNS parser to query DNS events using the `ResponseCodeName`, `SrcIpAddr`, and `TimeGenerated` normalized fields:

```kusto
_Im_Dns(starttime=ago(1d), responsecodename='NXDOMAIN')
  | summarize count() by SrcIpAddr, bin(TimeGenerated,15m)
```

The example uses filtering parameters, which improve ASIM performance. The same example without filtering parameters would look like this:

```kusto
_Im_Dns
  | where TimeGenerated > ago(1d)
  | where ResponseCodeName =~ "NXDOMAIN"
  | summarize count() by SrcIpAddr, bin(TimeGenerated,15m)
```

The following table lists the available unifying parsers:

| Schema | Unifying parser |
| --- | --- |
| Agent Event | \_Im\_AgentEvent |
| Alert Event | \_Im\_AlertEvent |
| Asset Entity | \_Im\_AssetEntity |
| Audit Event | \_Im\_AuditEvent |
| Authentication | \_Im\_Authentication |
| DHCP Event | \_Im\_DhcpEvent |
| Dns | \_Im\_Dns |
| Email Event | \_Im\_EmailEvent |
| File Event | \_Im\_FileEvent |
| Network Session | \_Im\_NetworkSession |
| Process Event | \_Im\_ProcessEvent \_Im\_ProcessCreate \_Im\_ProcessTerminate |
| Registry Event | \_Im\_RegistryEvent |
| User Management | \_Im\_UserManagement |
| Web Session | \_Im\_WebSession |

## Optimizing parsing using parameters

Using parsers might affect your query performance, primarily from filtering the results after parsing. For this reason, many parsers have optional filtering parameters, which enable you to filter before parsing and enhance query performance. With query optimization and prefiltering efforts, ASIM parsers often provide better performance when compared to not using normalization at all.

When invoking the parser, always use available filtering parameters by adding one or more named parameters to ensure optimal performance of the ASIM parsers.

Each schema has a standard set of filtering parameters documented in the relevant schema documentation. Filtering parameters are entirely optional.

For an example of using filtering parsers, see Unifying parsers.

## The pack parameter

To ensure efficiency, parsers maintain only normalized fields. Fields that aren't normalized have less value when combined with other sources. Some parsers support the *pack* parameter. When the *pack* parameter is set to `true`, the parser will pack extra data into the *AdditionalFields* dynamic field.

The [parsers list](normalization-parsers-list) article notes parsers that support the *pack* parameter.
