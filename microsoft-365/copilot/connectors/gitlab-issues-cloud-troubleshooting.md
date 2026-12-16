---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7ByG69peeFMFPjwIBHeHyCRt1kY="
last_modified: Sat, 05 Dec 2026 08:29:29 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/gitlab-issues-cloud-troubleshooting
sha256: 54bf74ff500f715f9ce1e5b38494bf52e644c9f2260a61769566bd1b5512d4f6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# GitLab Issues Cloud connector troubleshooting - Microsoft 365 Copilot connectors

The GitLab Issues Cloud Microsoft 365 Copilot connector enables your organization to index issue data stored in GitLab.com and makes that information available in Microsoft 365 Copilot and Microsoft Search. This article provides troubleshooting information for common errors that you might encounter when you deploy the GitLab Issues Cloud connector.

## GitLab Issues Cloud connector troubleshooting

The following table lists common errors, their possible causes, and recommended resolutions.

| Error message | Possible reason | Resolution |
| --- | --- | --- |
| **Having trouble? Try signing in again.** | The sign-in attempt in the popup window was unsuccessful. | Try signing in again. If the issue persists, reauthorize the connector in the Microsoft 365 admin center. |
| **The account doesn't have permission to access this data source.** | The authentication was successful, but the GitLab account lacks the necessary permissions or scopes such as `read_api`. | Make sure the authentication account has access to the GitLab projects whose issues you want to index, that it can read issues in those projects, and that the correct scopes (for example, `read_api`) are granted. Update the credentials if needed. |
| **Failed to connect to GitLab.** | The GitLab server is unreachable due to network issues, incorrect GitLab URL, or firewall settings. | Confirm that GitLab is accessible from your environment, verify network connectivity, and check firewall configuration. |
| **The crawler account does not have permissions for the item.** | The crawler account lacks read access to the GitLab project or its issues. | Verify that the crawler account can view issues in the relevant GitLab projects. If issue visibility depends on project-level permissions (such as repository membership), ensure those permissions are granted, and confirm that authentication credentials are current. |
