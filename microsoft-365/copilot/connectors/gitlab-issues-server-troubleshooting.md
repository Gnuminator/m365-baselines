---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-server-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "SqRyV7g+u3+1JlVw6MdV/OaovCs="
last_modified: Sat, 05 Dec 2026 08:29:29 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/gitlab-issues-server-troubleshooting
sha256: ca37908216db641f24bf78d38b9ac665fcddcef48acd30619ae42e999cb9964f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the GitLab Issues Server connector - Microsoft 365 Copilot connectors

The GitLab Issues Server Microsoft 365 Copilot connector integrates GitLab issue data into Microsoft 365. This article provides troubleshooting information for common errors that you might encounter when you deploy the GitLab Issues Server connector.

## GitLab Issues Server connector troubleshooting

The following table lists common errors, possible causes, and recommended actions.

| Step | Error message | Possible reason | Resolution |
| --- | --- | --- | --- |
| Authentication | Having trouble? Try signing in again. | The sign‑in attempt in the popup window was unsuccessful. | Try again. Confirm correct GitLab OAuth credentials and retry authentication. |
| Authentication | The account doesn't have permission to access this data source. | Authentication succeeded, but the user lacks required GitLab permissions. Ensure that the `read_api` scope is granted and the user has access to selected repositories, issues, and wikis. | Update the GitLab OAuth scopes and confirm the account has project and group permissions. |
| Crawl initialization | Failed to connect to GitLab. | GitLab is unreachable due to network issues, incorrect server URL, or firewall restrictions. | Confirm the GitLab instance URL, verify the server is running, and ensure the Microsoft Graph Connector Agent can reach the GitLab server. |
| Item fetching | The crawler account doesn't have permissions for the item. | The authentication account lacks read access for specific issues, repositories, or wiki pages. | Grant the account appropriate access to repositories, issues, or wiki pages in GitLab. |
| Authentication | Invalid authentication type selected. | The wrong authentication method was chosen. GitLab Issues Server supports OAuth 2.0. (Pattern derived from similar GitHub connector issues.) | Select OAuth 2.0 as the authentication type and retry. |
| Content preview | No searchable items found when previewing content. | GitLab returned no items matching the crawl configuration. | Ensure at least one searchable GitLab issue exists and confirm the connector query settings. |
