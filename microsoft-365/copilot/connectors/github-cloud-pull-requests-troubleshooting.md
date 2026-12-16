---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/github-cloud-pull-requests-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "s9BcKigOVwVP8CgFafWgOko8T8Q="
last_modified: Sat, 05 Dec 2026 08:29:26 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/github-cloud-pull-requests-troubleshooting
sha256: 4ae8d3c3d2cfd94cd47594b30fa35c00b09e282f32903d8286bf7ca6d308768d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the GitHub Cloud Pull Requests connector - Microsoft 365 Copilot connectors

The GitHub Cloud Pull Requests Microsoft 365 Copilot connector enables your organization to index pull requests stored in GitHub repositories into Microsoft 365 Copilot and Microsoft Search experiences. This article provides troubleshooting information for common errors that you might encounter when you deploy or use the connector.

To verify GitHub configuration information to help troubleshoot errors, see [Set up the GitHub service for connector ingestion](github-cloud-pull-requests-admin-setup).

## GitHub Cloud Pull Requests connector troubleshooting

The following table lists common errors and possible resolutions for those errors.

| Error | Possible cause | Resolution |
| --- | --- | --- |
| **Authentication failed** | Incorrect client ID, client secret, or private key. | Verify that the GitHub App credentials entered in the Microsoft 365 admin center match the values generated in GitHub. Regenerate the client secret if necessary. |
| **SSO sign in not supported** | GitHub authentication flow doesn't support single sign-on (SSO) during setup. | Ensure the account used for authentication is signed in directly to GitHub before configuring the connector. |
| **Insufficient permissions** | GitHub app permissions aren't set correctly. | Confirm that the GitHub app has **Read-only** permissions for Administration, Metadata, Pull Requests, Members, and Email addresses. |
| **Connector stopped crawling** | IP firewall restrictions block connector access. | Add the connector's IP ranges to the allowlist in your firewall settings. For details, see [Configure firewall settings](github-cloud-pull-requests-admin-setup#configure-firewall-settings). |
| **Identity mapping failed** | GitHub user identities don't match Microsoft Entra ID properties. | Review identity mapping settings in the connector configuration. Use email, sign-in, or name mapping, and apply regex transformations if needed. |
| **Rate limit exceeded** | GitHub API rate limits reached for the authenticated user. | Use separate user accounts for OAuth authentication with each connection to distribute API calls. |
