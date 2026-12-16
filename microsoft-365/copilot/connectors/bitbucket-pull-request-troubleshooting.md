---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-pull-request-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "G+wPSdJWz/Y4bJPRHvpBiNO0gyI="
last_modified: Sat, 05 Dec 2026 08:29:15 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/bitbucket-pull-request-troubleshooting
sha256: d7e44e20c8c52169eec77b91c0084da54bc7457c1ab5c5b062e3d1f0e8def8de
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Bitbucket Pull Request connector - Microsoft 365 Copilot connectors

The Bitbucket Pull Request Microsoft 365 Copilot connector integrates Bitbucket pull request content into Microsoft 365, so Copilot, Copilot Search, and Microsoft Search can surface relevant pull requests and engineering context directly within Microsoft 365. This article provides troubleshooting information for common errors that you might encounter when you deploy the Bitbucket Pull Request connector.

## Bitbucket Pull Request connector troubleshooting

The following table lists common errors, possible causes, and resolution steps.

| Error message | Possible cause | Resolution |
| --- | --- | --- |
| Data source unreachable | Can't reach Bitbucket API. Network issues or Bitbucket outage. | Check Bitbucket status page. This issue can be transient - retry later. |
| Source throttling crawl | Too many API requests to Bitbucket API (HTTP 429). | Automatic retry with exponential backoff (30s coefficient, rate 2x). Reduce crawl frequency if persistent. |
| Authentication error | OAuth token is invalid, expired, or missing (HTTP 401). App credentials might be incorrect. | Reauthenticate the connection with valid Bitbucket OAuth credentials. Verify OAuth app client ID and secret. |
| Authorization error | Insufficient permissions to access workspace/repository (HTTP 403). | Ensure OAuth app has repository, account, pull request scopes. Verify user has read access to repositories. |
| Credentials expired | OAuth refresh token is invalid or expired. | Reauthenticate and obtain new OAuth tokens. Check if OAuth app access was revoked in Bitbucket settings. |
| Identity mapping errors | Bitbucket user identities don't match Microsoft Entra ID properties. | Configure identity mapping using email, sign in, or name. Use regex transformations if direct mapping fails. |
| No searchable items found when previewing content | Preview returned no results. No pull requests (PR connector) or no searchable documents (Knowledge connector). | **PR:** Ensure at least one pull request exists in selected repositories. **Knowledge:** Ensure at least one .md or .txt file exists in selected repositories. |
| Internal error | Unexpected error during crawl operation. | Check connector logs. Contact support if persistent. |
