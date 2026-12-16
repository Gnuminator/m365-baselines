---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "jKUZ/FCJ//qOgRRUaaR6cKv68ac="
last_modified: Sat, 05 Dec 2026 08:29:14 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/bitbucket-knowledge-troubleshooting
sha256: c9a5c0fd0fa9627e4263709daf4c2c41f359e0aac5d5ccd140c2a51a840d4bef
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Bitbucket Knowledge connector troubleshooting - Microsoft 365 Copilot connectors

The Bitbucket Knowledge connector indexes Markdown (.md) and text (.txt) files from your Bitbucket Cloud repositories so users can retrieve documentation through Copilot, Copilot Search, and Microsoft Search. This article provides troubleshooting information for common issues you might encounter when deploying or indexing content by using the Bitbucket Knowledge connector.

## Bitbucket Knowledge connector troubleshooting

The following table lists common errors you might encounter when you configure or use the Bitbucket Knowledge connector, along with possible causes and recommended resolutions.

| **Error message** | **Possible cause** | **Resolution** |
| --- | --- | --- |
| **Data source unreachable** | The connector can't reach the Bitbucket API due to network issues or a Bitbucket service outage. | Check the Bitbucket status page and confirm network availability. Retry the operation after the service stabilizes. |
| **Source throttling crawl** | Too many API requests to the Bitbucket API resulted in HTTP 429 responses. | The connector automatically retries with exponential backoff. If the issue persists, reduce the crawl frequency or distribute indexing load across multiple OAuth users. |
| **Authentication error** | OAuth token is invalid, expired, or missing. App credentials might be incorrect. | Reauthenticate using valid Bitbucket OAuth credentials. Verify that the OAuth consumer key and secret are correct. |
| **Authorization error** | Insufficient permissions to access the workspace or repositories (HTTP 403). | Ensure the OAuth app has **account**, **repositories**, and **pull request** permissions. Confirm the authenticated user has read access to all selected repositories. |
| **Credentials expired** | The OAuth refresh token is invalid or expired. | Reauthenticate to generate new OAuth tokens. Confirm that OAuth access wasn’t revoked in Bitbucket settings. |
| **Identity mapping errors** | Bitbucket user identities (full name or public name) don’t match Microsoft Entra ID properties. | Configure identity mapping using full name, public name, or a regex transformation to align user identities. |
| **No searchable items found when previewing content** | The selected repositories contain no `.md` or `.txt` files, or the preview query returned no results. | Confirm that the repositories include documentation files. Ensure that folders such as `/docs`, `/runbooks`, or `/onboarding` contain Markdown or text files. |
| **Internal error** | An unexpected error occurred during indexing. | Check connector logs for details. If the issue persists, contact Microsoft support. |
