---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/github-server-pull-requests-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0tIaujH07lfN0Lr6poofUeEjsN0="
last_modified: Sat, 05 Dec 2026 08:29:28 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/github-server-pull-requests-troubleshooting
sha256: b8c65ea14009eb877e6eb1f11fa8dd9981372d44390b8746d987e8843d0e31b2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# GitHub Server Pull Requests connector troubleshooting - Microsoft 365 Copilot connectors

The GitHub Server Pull Requests connector enables your organization to index pull request metadata from GitHub Enterprise Server and surface it in Microsoft 365 Copilot, Copilot Search, and Microsoft Search. This article provides troubleshooting information for common errors that you might encounter when deploying or indexing data with the GitHub Server Pull Requests connector.

To verify GitHub configuration prerequisites that may help troubleshoot errors, see [Set up the GitHub service for GitHub Server Pull Requests connector ingestion](github-server-pull-requests-admin-setup).

## GitHub Server Pull Requests connector troubleshooting

The following table lists common errors and possible resolutions.

| Scenario | Error | Resolution |
| --- | --- | --- |
| GitHub app not installed in target organization during test authentication | The GitHub app isn't installed in the selected organization. | Install the GitHub app in the organization settings before authorizing. |
| No GitHub organizations detected for OBO authentication during test | No organizations were found for the provided credentials. | Install the GitHub app in your organization's settings before authorizing. |
| Token retrieval failed during test authentication | Unable to obtain an access token. | Verify and update your credentials. |
| Missing required GitHub app permissions detected during test authentication | Missing required permissions. | Be sure to grant all required GitHub app permissions. For details, see [Use a custom GitHub app for authentication](github-server-pull-requests-admin-setup#use-a-custom-github-app-for-authentication). |
| Test authentication request blocked by IP restriction | The request was blocked due to IP restrictions. | Add the GCS computer IP address to the allowlist. |
| Invalid authentication type selected during connection creation | Invalid authentication type selected. | Use a supported authentication type. |
| No searchable items found when previewing content | Preview returned no results. | Make sure that at least one searchable item exists. |
