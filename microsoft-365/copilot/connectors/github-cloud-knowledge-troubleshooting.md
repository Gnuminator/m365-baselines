---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/github-cloud-knowledge-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Kk1N88IM2bKnQbTAfhDfv8QBs+U="
last_modified: Sat, 05 Dec 2026 08:29:25 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/github-cloud-knowledge-troubleshooting
sha256: 9ff422dedc5972aa9616d803c489dde15fd7616c7ef73ace71f229b5b5359153
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the GitHub Cloud Knowledge connector - Microsoft 365 Copilot connectors

The GitHub Cloud Knowledge Microsoft 365 Copilot connector enables organizations to index markdown and text files from GitHub repositories into Microsoft 365 Copilot and Microsoft Search experiences. This article provides troubleshooting information for common errors that you might encounter when deploying or managing the connector.

To verify GitHub configuration information to help troubleshoot errors, see [Set up the GitHub service for GitHub Cloud Knowledge connector ingestion](github-cloud-knowledge-admin-setup).

## GitHub Cloud Knowledge connector troubleshooting

The following table lists common errors and steps to resolve them:

| Error message or issue | Possible cause | Resolution |
| --- | --- | --- |
| **Authentication failed** | Incorrect client ID, client secret, or private key | Verify that the GitHub app credentials are correct. Regenerate the client secret if needed. For details, see [Set up the GitHub service](github-cloud-knowledge-admin-setup). |
| **SSO not supported** | GitHub authentication flow doesn't support single sign-on (SSO) during setup | Make sure that enterprise-managed users sign in before performing setup actions. |
| **No data indexed** | API access not enabled or incorrect repository selection | Confirm that your GitHub instance is accessible via API and that the correct repositories are selected in the connector configuration. |
| **Permission mapping errors** | GitHub identities not mapped to Microsoft Entra ID | Review identity mapping settings. Use email, sign-in, or name mapping options. If direct mapping fails, apply regex transformations. |
| **Rate limit exceeded** | OAuth authentication using a single account | Use separate user accounts for OAuth authentication to avoid hitting GitHub rate limits. |
| **Case-sensitive search issues** | Repository and file names are case-sensitive | When using Index Browser or troubleshooting search results, be sure to match the casing for repository and file names. |
