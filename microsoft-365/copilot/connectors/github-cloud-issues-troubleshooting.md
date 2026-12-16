---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/github-cloud-issues-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "3zT1WQaCwe58nbPFqLJtGDkrYhk="
last_modified: Sat, 05 Dec 2026 08:29:25 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/github-cloud-issues-troubleshooting
sha256: 85daf55945860dd201af49da4958d46d04837903c982ea8a90b2adfa1e2399f8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the GitHub Cloud Issues connector - Microsoft 365 Copilot connectors

The GitHub Cloud Issues Microsoft 365 Copilot connector enables your organization to index GitHub issues so they can be surfaced in Microsoft 365 Copilot and Microsoft Search experiences. This article provides troubleshooting information for common errors that you might encounter when you deploy or use the connector.

To verify GitHub configuration information to help troubleshoot errors, see [Set up the GitHub service for GitHub Cloud Issues connector ingestion](github-cloud-issues-admin-setup).

## GitHub Cloud Issues connector troubleshooting

The following table lists common errors and steps to resolve them.

| Error message or issue | Possible cause | Resolution |
| --- | --- | --- |
| **Authentication failed** | Incorrect client ID, client secret, or private key used during setup. | Verify that the GitHub App credentials match the values in your GitHub App configuration. Regenerate the client secret if necessary. |
| **SSO login not supported** | Attempting to authenticate using single sign-on (SSO) during connector setup. | Sign in with a GitHub account that doesn't require SSO for configuration. |
| **Insufficient permissions** | GitHub App doesn't have the required permissions. | Make sure that the GitHub App has read-only permissions for Administration, Metadata, Issues, Members, and Email addresses. |
| **Crawl failures after IP restriction** | Firewall rules block connector IP ranges. | Add the connector’s IP ranges to your allowlist. For details, see [Firewall settings](github-cloud-issues-admin-setup#configure-firewall-settings). |
| **Identity mapping errors** | GitHub user identities don't match Microsoft Entra ID properties. | Configure identity mapping using email, sign in, or name. Use regex transformations if direct mapping fails. |
| **Rate limit exceeded** | Too many requests from a single GitHub user account. | Use separate user accounts for OAuth authentication to distribute API calls. |
