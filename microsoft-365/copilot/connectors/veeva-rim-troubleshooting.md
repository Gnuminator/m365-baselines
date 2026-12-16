---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/veeva-rim-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "UkFplKlvxMC5/rpDcWSi+PsY0Aw="
last_modified: Sat, 05 Dec 2026 08:29:51 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/veeva-rim-troubleshooting
sha256: bb6ba6683da99410973428ddab94e6aeec50c40dfeff49b4f759916518f89534
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Veeva Vault RIM connector troubleshooting - Microsoft 365 Copilot connectors

The Veeva Vault RIM Microsoft 365 Copilot connector allows organizations to index regulatory submissions and compliance documents from Veeva Vault into Microsoft Graph, making them accessible across Microsoft 365 experiences, including Microsoft 365 Copilot and Microsoft Search.

This article provides troubleshooting information for common errors that you might encounter when you deploy the Veeva Vault RIM connector.

## Veeva Vault RIM connector troubleshooting

The following table lists common errors that can occur when you configure the Veeva Vault RIM Microsoft 365 Copilot connector.

| Error | Description | Resolution |
| --- | --- | --- |
| `INVALID_SESSION_ID` | Authentication session expired or invalid. | Reauthenticate with valid credentials. |
| `INSUFFICIENT_ACCESS` | User lacks permissions to access files. | Verify user roles and access control lists (ACLs) in Veeva Vault. |
| `API_LIMIT_EXCEEDED` | Too many API requests made in a short period. | Adjust crawl frequency or retry after some time. |
| Missing Properties or Documents | Required metadata properties aren't enabled. | Make sure that metadata properties are enabled in Veeva Vault and test retrieval. |

To view more error types, select the connection and choose **Error details** &gt; **Error code**. For more information, see [Monitor your connections](manage-connector).
