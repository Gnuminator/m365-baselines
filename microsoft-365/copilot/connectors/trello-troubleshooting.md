---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0c+uFWwjcv6kgkWi0CNGMJY+iOw="
last_modified: Sat, 05 Dec 2026 08:29:47 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/trello-troubleshooting
sha256: f37ee8b36b829718633bb3eb95de6a951022d5dc6956e53dcffe3964a1fea955
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Trello connector - Microsoft 365 Copilot connectors

The Trello Microsoft 365 Copilot connector enables your organization to index Trello cards so users can discover, access, and use Trello content directly within Microsoft 365 experiences. This article provides troubleshooting information for common errors that you might encounter when you deploy the Trello connector.

## Trello connector troubleshooting

The following table lists common errors and troubleshooting steps.

| Error | Troubleshooting steps |
| --- | --- |
| Required permission scopes are missing | Make sure that all required scopes are selected in the Trello app configuration. |
| OAuth 2.0 flow failed | Verify credential information and confirm that the Trello app is configured correctly in the OAuth settings tab. |
| OAuth 2.0 flow failed due to user role | Confirm that the Trello user associated with the access token holds the required administrative role and is active. |
| Security credentials expired | Sign in again and refresh credentials. Copy the latest app key and app secret from the Trello app console. |
| Invalid credentials detected | Check credential information and confirm that permission scopes in the Trello app configuration are correctly set. |
