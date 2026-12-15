---
source: https://learn.microsoft.com/purview/data-security-investigations-ref-limits
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GSZoXqDok2sghn873G+BntP6zTA="
last_modified: Wed, 09 Dec 2026 06:49:09 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-security-investigations-ref-limits
sha256: 8fcce9b1b40ab1860aedbf8e98a21c0256d23fa5cf4c4217742252de8d9fe565
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Limits in Data Security Investigations

This article describes the limits in Microsoft Purview Data Security Investigations.

## Investigation limits

The following table lists the limits for investigations in Data Security Investigations.

| Description of limit | Data Security Investigations feature support |
| --- | --- |
| Total number of documents that you can add to an investigation. | 40 million |
| Total file size per investigation. | 1 TB |

## Purge limits

The following table lists the limits for purge in Data Security Investigations.

| Description of limit | Data Security Investigations feature support |
| --- | --- |
| Maximum number of items per purge search query. | 10,000 |

## Search and integration limits

The following table lists the search and integration limits for Data Security Investigations. These limits apply to searches and investigations created from the following solutions:

- [Audit search](data-security-investigations-search#audit-search)
- [Endpoint DLP evidence collection](data-security-investigations-search#endpoint-dlp-evidence-collection-preview). For more information about endpoint DLP, see [Learn about endpoint data loss prevention](endpoint-dlp-learn-about).
- [Insider Risk Management](data-security-investigations-investigation#create-an-investigation-from-insider-risk-management)
- [Microsoft Defender XDR](data-security-investigations-investigation#create-an-investigation-from-defender-xdr)

| Description of limit | Data Security Investigations feature support |
| --- | --- |
| Maximum items returned per search or integration query. | Approximately 3,000 |
| Maximum concurrent audit searches per user. | 10 |

Tip

If your investigation involves more than approximately 3,000 audit items, you can split the data into smaller time-based slices. For more information, see [Work with large audit search results](data-security-investigations-search#work-with-large-audit-search-results).
