---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/veeva-promomats-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "MMOxIX6HTUfkNd3SYEC3DyNEVvQ="
last_modified: Sat, 05 Dec 2026 08:29:50 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/veeva-promomats-troubleshooting
sha256: e4a5f75af04aef95b8a11035dafef125681df86ec0db0beb9fb1dcbee85bdbf0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Veeva PromoMats connector troubleshooting - Microsoft 365 Copilot connectors

The Veeva PromoMats Microsoft 365 Copilot connector enables organizations to index and surface approved promotional marketing materials and related compliant content from Veeva Vault PromoMats into the Microsoft 365 ecosystem.

This article provides troubleshooting information for common errors that you might encounter when you deploy the Veeva PromoMats connector.

## Veeva PromoMats connector troubleshooting

The following table lists common errors that can occur when you configure the Veeva PromoMats Microsoft 365 Copilot connector.

| Error | Description | Resolution |
| --- | --- | --- |
| `INVALID_SESSION_ID` | Authentication session expired or invalid. | Reauthenticate with valid credentials. |
| `INSUFFICIENT_ACCESS` | User lacks permissions to access files. | Verify user roles and access control lists (ACLs) in Veeva Vault. |
| `API_LIMIT_EXCEEDED` | Too many API requests made in a short period. | Adjust crawl frequency or retry after some time. |
| Missing Properties or Documents | Required metadata properties aren't enabled. | Make sure that metadata properties are enabled in Veeva Vault and test retrieval. |

To view more error types, select the connection and choose **Error details** &gt; **Error code**. For more information, see [Monitor your connections](manage-connector).
