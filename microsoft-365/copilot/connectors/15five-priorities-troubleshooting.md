---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "aABOsSda1rh/M78P3pK+n7SflWM="
last_modified: Sat, 05 Dec 2026 08:29:07 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/15five-priorities-troubleshooting
sha256: de39c8ff02737ded259e66d0b9847fc6af18465495fe28379274efdf7e99cc13
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the 15Five Priorities connector - Microsoft 365 Copilot connectors

The 15Five Priorities Microsoft 365 Copilot connector enables your organization to index 15Five priority data so the data surfaces in Microsoft 365 Copilot and Microsoft Search experiences. This article provides troubleshooting information for common errors that you might encounter when you deploy the connector.

## 15Five Priorities connector troubleshooting

The following table lists common errors and troubleshooting steps.

| Error | Resolution |
| --- | --- |
| Your security credentials expired for this session. Please go back and sign in again with your app key and app secret. | Credential information expired. Create a new key in the 15Five integrations settings and copy the latest access token from the settings tab in 15Five to authenticate. |
| Invalid credentials detected. Please check the credential info and check the permission scopes of the 15Five App. | This error indicates invalid credentials. Go to the 15Five integrations settings and verify that the access token is correct. |
