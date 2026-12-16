---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/veeva-qualitydocs-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5bWE5U7eMlbLjpA2iNp+5FC99Xo="
last_modified: Sat, 05 Dec 2026 08:29:50 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/veeva-qualitydocs-troubleshooting
sha256: 7ad90f992a1629e43fa8598914a87f76c2dd7d3fe198012d7892542ce3d0fef5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Veeva QualityDocs connector - Microsoft 365 Copilot connectors

The Veeva QualityDocs Microsoft 365 Copilot connector enables organizations to index controlled quality documents—such as Standard Operating Procedures (SOPs), work instructions, policies, CAPAs, and batch records—from Veeva Vault QualityDocs into Microsoft Graph.

This article provides troubleshooting information for common errors that you might encounter when you deploy the Veeva QualityDocs connector.

## Veeva QualityDocs connector troubleshooting

The following table lists common errors that can occur when you configure the Veeva QualityDocs Microsoft 365 Copilot connector.

| Error | Description | Resolution |
| --- | --- | --- |
| `INVALID_SESSION_ID` | Authentication session expired or invalid. | Reauthenticate with valid credentials. |
| `INSUFFICIENT_ACCESS` | User lacks permissions to access files. | Verify user roles and ACLs in Veeva Vault. |
| `API_LIMIT_EXCEEDED` | Too many API requests made in a short period. | Adjust crawl frequency or retry after some time. |
| Missing Properties or Documents | Required metadata properties are not enabled. | Make sure that metadata properties are enabled in Veeva Vault and test retrieval. |

To view more error types, select the connection and choose **error details** &gt; **error code**. For more information, see [Monitor your connections](manage-connector).
