---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/dropbox-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rfwKaUZCYgT5dR4PSKvVAnzJTqg="
last_modified: Sat, 05 Dec 2026 08:29:20 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/dropbox-troubleshooting
sha256: 755bd167df4f99f839a914ea018b1a23aba24efa768e53ca6be7e4caa88872e0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Dropbox connector - Microsoft 365 Copilot connectors

The Dropbox connector integrates Dropbox content into Microsoft 365, so Copilot and Microsoft Search can surface files and insights directly within apps such as Teams, Outlook, and SharePoint. This article provides troubleshooting guidance for common issues you might encounter when deploying the Dropbox connector.

To verify Dropbox configuration and assist with troubleshooting, see [Set up the Dropbox service for Dropbox Microsoft 365 Copilot connector ingestion](dropbox-admin-setup).

## Dropbox connector troubleshooting

The following table lists common errors and troubleshooting steps.

| Error | Troubleshooting steps |
| --- | --- |
| Required permission scopes are missing | Make sure that all required scopes are selected in the Dropbox App Console: **Individual scopes:** files.metadata.read, files.content.read, sharing.read, file\_requests.read **Team scopes:** team\_info.read, team\_data.member, team\_data.governance.write, team\_data.governance.read, team\_data.content.read, files.team\_metadata.read, members.read, groups.read, events.read |
| OAuth 2.0 flow failed | Verify credential information and confirm that the Dropbox App is configured correctly in the **OAuth 2.0** settings tab. |
| OAuth 2.0 flow failed due to user role | Confirm that the Dropbox user associated with the team access token holds the team admin role and is active. |
| Security credentials expired | Sign in again and refresh credentials. Copy the latest app key and app secret from the Dropbox App Console. |
| Invalid credentials detected | Check credential information and confirm that permission scopes in the Dropbox App Console are correctly configured. |
