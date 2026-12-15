---
source: https://learn.microsoft.com/azure/sentinel/normalization-parsers-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bInK/nJhixxjuNqZnW3kIrhXjzE="
last_modified: Fri, 11 Dec 2026 13:04:09 GMT
learn_updated_at: 2026-12-11T08:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/normalization-parsers-overview
sha256: fc1b539f5b9df1c0ac8881de7a1a93e4101b185167b143948a8b517e75aebb53
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Sentinel Advanced Security Information Model (ASIM) parsers overview

In Microsoft Sentinel, parsing and [normalizing](normalization) happens both in query time and ingest time. A parser maps source-specific logs to an ASIM schema. A query-time parser is a Kusto Query Language (KQL) function that runs over stored data. An ingest-time parser is a transformation that runs on incoming data before it's stored. Both can contribute to the same ASIM query, but you configure and maintain them differently.

Users [use Advanced Security Information Model (ASIM) parsers](normalization-about-parsers) instead of table names in their queries to view data in a normalized format, and to include all data relevant to the schema in your query.

To understand how parsers fit within the ASIM architecture, refer to the [ASIM architecture diagram](normalization#asim-components).

## Query Time Parsers

### Built-in ASIM parsers and workspace-deployed parsers

ASIM parsers are built in and available out-of-the-box in every Microsoft Sentinel workspace.

ASIM also supports deploying parsers to specific workspaces [from GitHub](https://aka.ms/DeployASIM), using an ARM template. Workspace deployed parsers are used for ASIM parser development and management. Workspace deployed parsers are functionally equivalent, but have slightly different naming conventions, allowing both parser sets to coexist with built-in parsers in the same Microsoft Sentinel workspace. Read more about [workspace deployed parsers](normalization-about-workspace-parsers) to deploy, use and manage them.

It is recommended to use built-in parsers when developing ASIM content. Workspace deployed parsers are typically used during the parser development process or to provide modified versions of built-in parsers as described in [managing parsers](normalization-manage-parsers)

### Parser hierarchy and naming

ASIM includes two levels of parsers: **unifying** parser and **source-specific** parsers. The user usually uses the **unifying** parser for the relevant schema, ensuring all data relevant to the schema is queried. The **unifying** parser in turn calls **source-specific** parsers to perform the actual parsing and normalization, which is specific for each source.

The unifying parser name is `_Im_<schema>` where `<schema>` stands for the specific schema it serves. Source-specific parsers can also be used independently. Their naming convention is `_Im_<schema>_<source>V<version>`. You can find a list of source-specific parsers in the [ASIM parsers list](normalization-parsers-list).

Note

A corresponding set of parsers that use `_ASim_<schema>`. These parsers do not support filtering parameters and are provided for backward compatibility.

Tip

The parser hierarchy adds a layer to support customization. For more information, see [Managing ASIM parsers](normalization-develop-parsers).

## Ingest Time Parsers

There are two groups of ingest time parsers - Microsoft-owned parsers that are managed and configured through [Parser management](normalization-manage-ingest-time-parsers) and customer-authored DCR transformations. For more information, also refer to [ingest time normalization](normalization-ingest-time).
