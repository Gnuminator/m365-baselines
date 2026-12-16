---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/item-delete-notification
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "cBRLvdDzJ+GXEtHPrH7qgeR29v4="
last_modified: Sat, 05 Dec 2026 08:29:33 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/item-delete-notification
sha256: 84236dd2bba60731083515a6764018d90372ab125d02e6f5df01e24c54dcf7a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connectors item delete notifications - Microsoft 365 Copilot connectors

The following information pertains to customers who are part of a preview offering wherein their ingested data from Microsoft 365 Copilot connectors appears in the Topics card. This information applies when an item (for example, a file or other content) is deleted from the source system and should be processed and deleted from the Microsoft system within 30 days.

## Connector types

For partner-built Microsoft 365 Copilot connectors, we don't have any direct visibility into when an item is created, updated, or deleted in the data source. The first point of visibility is when the connector invokes public Microsoft Graph APIs via a create, read, update, or delete operation.

For Microsoft 365 Copilot connectors built by Microsoft, the crawl setting that is set by the AI administrator determines when an item deletion is detected. The reliability of the data depends on the availability and reliability of the data source to process the request.

## Ensure timely item deletion

Given that there can be delays between when an item is deleted or changed in the data source and when Microsoft first detects this operation, we recommend that you schedule an incremental crawl or full crawl in less than 14 days to improve detection.

For more information, see [Crawl scheduling](/en-us/microsoft-365/copilot/connectors/deployment-overview?branch=pr-en-us-11#crawl-scheduling).
