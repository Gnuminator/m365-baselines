---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/jira-data-center-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Q/8ra6PD42svIIIPxPLqZ6OK5eA="
last_modified: Sat, 05 Dec 2026 08:29:35 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/jira-data-center-troubleshooting
sha256: ad146f0902080affaaeddb4ec71bd5faa9d415e5a578379bc470c6e9f517d98a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Jira Data Center connector troubleshooting - Microsoft 365 Copilot connectors

The Jira Data Center Microsoft 365 Copilot connector indexes Jira Data Center issues and project data so users can retrieve and analyze content in Microsoft 365. This article provides troubleshooting information for common errors that you might encounter when you deploy the Jira Data Center connector or run the connection.

## Jira Data Center connector troubleshooting

The following table lists common issues you might encounter during connector deployment or indexing and provides possible causes.

| Deployment step | Error or error message | Possible cause |
| --- | --- | --- |
| **Connection settings** | Unable to reach the Jira Data Center service. | The Microsoft Graph Connector Agent might be offline or disconnected. Firewall or proxy rules might be blocking outbound access to the Jira Data Center URL. Verify agent connectivity and network allowlists. |
| **Connection settings** | The request is malformed or incorrect. | The Jira site URL might be incorrect. Make sure that the URL begins with `https://` and doesn’t contain trailing slashes. |
| **Authentication** | The client doesn't have permission to perform the action. | The client ID or client secret from Jira Application Links might be invalid or incorrect. Confirm that the Application Link is configured as an *Incoming* connection with **Admin** scope selected. |
| **Select properties** | No preview results appear. | The JQL string might be invalid, the selected projects might not contain matching items, or the service account might not have **Browse Projects** permission for the target projects. |
| **Sync** | Permissions aren't syncing correctly. | Identity mapping might be misconfigured. Jira email addresses might not match Microsoft Entra ID user principal names (UPNs), or the Regex rule for non-Entra ID environments might be incorrect. |
| **Sync** | Some issues are missing after a crawl completes. | Jira Data Center rate limiting might be rejecting API requests during the crawl. Verify that the service account is exempt from rate limiting, or that limits are set to per-minute or per-hour - not per-second. Per-second throttling can cause partial crawl failures where some issues might be skipped and not indexed. |
