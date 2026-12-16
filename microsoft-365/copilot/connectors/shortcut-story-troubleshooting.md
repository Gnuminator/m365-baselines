---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "jT6LKsq0sMIAzn7yoYGZd/dcGgM="
last_modified: Sat, 05 Dec 2026 08:29:45 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/shortcut-story-troubleshooting
sha256: e1ce21a03c2199e40dd7cd1cdcc5ebcf6e0aff768442854f559671d86e4c94c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Shortcut Story connector troubleshooting - Microsoft 365 Copilot connectors

The Shortcut Story Microsoft 365 Copilot connector empowers your organization to index and search Shortcut stories across your enterprise. This article provides troubleshooting information for common errors that you might encounter when you deploy the Shortcut Story connector. Use these steps to resolve issues and ensure successful indexing of Shortcut stories.

## Shortcut Story connector troubleshooting

The following table lists common errors and troubleshooting steps.

| Error | Possible cause | Resolution |
| --- | --- | --- |
| Authentication failed | Invalid or missing API token | Confirm that the API token was generated in Shortcut under **Settings &gt; My Account &gt; API Token**. Ensure the token is active and entered correctly in the Microsoft 365 admin center. |
| Connector not indexing stories | Incorrect instance URL or network connectivity issues | Verify that the instance URL is `https://api.app.shortcut.com`. Check network connectivity and firewall settings to allow access to Shortcut API endpoints. |
| No items indexed after initial crawl | Crawl frequency or permissions misconfigured | Confirm that incremental crawl is set to run every 15 minutes and full crawl every day. Ensure access permissions are configured so only users with access to Shortcut content can view indexed stories. |
| Identity mapping errors | Entra ID mapping incomplete | Review identity mapping settings in **Custom setup**. Ensure Shortcut identities are mapped to Microsoft Entra IDs. |
| Data mismatch in Copilot responses | Schema or property configuration incorrect | Check property schema settings in **Manage properties**. Verify that key fields like `Name`, `Description`, and `Url` are marked as searchable and retrievable. |
