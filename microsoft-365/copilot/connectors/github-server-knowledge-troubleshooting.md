---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/github-server-knowledge-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "prigMmakMRKztoVTkt8imsaPABQ="
last_modified: Sat, 05 Dec 2026 08:29:27 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/github-server-knowledge-troubleshooting
sha256: 72149b3ff546ab191726f9646581651141eea70560123aff838882620e5e2965
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the GitHub Server Knowledge connector - Microsoft 365 Copilot connectors

The GitHub Server Knowledge connector integrates GitHub Enterprise knowledge into Microsoft 365, so Copilot and Microsoft Search can surface relevant wiki pages, Markdown files, and blogs. This article provides troubleshooting information for common errors that you might encounter when deploying or indexing data by using the connector.

To verify GitHub configuration information to help troubleshoot errors, see [Set up the GitHub service for connector ingestion](github-server-knowledge-admin-setup).

## GitHub Server Knowledge connector troubleshooting

The following table lists common errors and troubleshooting steps.

| Scenario | Error | Resolution |
| --- | --- | --- |
| GitHub app not installed in target organization during test authentication | The GitHub app isn't installed in the selected organization. | Install the GitHub app in the organization settings before authorizing. |
| No GitHub organizations detected for OBO authentication during test | No organizations were found for the provided credentials. | Install the GitHub app in your organization's settings before authorizing. |
| Token retrieval failed during test authentication | Unable to obtain an access token. | Verify and update your credentials. |
| Missing required GitHub app permissions detected during test authentication | Missing required permissions. | Be sure to grant all required GitHub app permissions. For details, see [Use a custom GitHub app for authentication](github-server-knowledge-admin-setup#use-a-custom-github-app-for-authentication). |
| Test authentication request blocked by IP restriction | The request was blocked due to IP restrictions. | Add the GCS computer IP address to the allow list. |
| Invalid authentication type selected during connection creation | Invalid authentication type selected. | Use a supported authentication type. |
| No searchable items found when previewing content | Preview returned no results. | Make sure that at least one searchable item exists. |
