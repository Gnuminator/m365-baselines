---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/freshservice-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ckzTg+7dMgJtT3iBUW1VFc0mqAA="
last_modified: Sat, 05 Dec 2026 08:29:23 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/freshservice-troubleshooting
sha256: 2b61e137ae5562980cfbf2e4dbb15f567d3c81dd633551ab2bff367646f6889f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Freshservice connector - Microsoft 365 Copilot connectors

The Freshservice Microsoft 365 Copilot connector enables your organization to index Freshservice solution article data and make it available to Microsoft 365 Copilot and Microsoft Search. This article provides troubleshooting information for common errors that you might encounter when you deploy the Freshservice connector.

## Freshservice connector troubleshooting

The following table lists common errors and troubleshooting steps for the Freshservice connector.

| Error message or symptom | Possible cause | Troubleshooting steps |
| --- | --- | --- |
| Your security credentials expired for this session. Go back and sign in again with your API key. | Credential information expired. | Create a new API key in the Freshservice API key setting and copy the latest key from the user profile setting page to authenticate. |
| Invalid credentials detected. Check the credentials information. | Common credential error. | Go back to the Freshservice API key setting and verify that the API key is correct. If needed, generate a new API key from your Freshservice user profile settings and update the connector configuration. |
