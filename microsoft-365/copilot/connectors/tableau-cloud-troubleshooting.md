---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/tableau-cloud-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "MCMB2SOhLH29lCr9vmSvMxivPlg="
last_modified: Sat, 05 Dec 2026 08:29:47 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/tableau-cloud-troubleshooting
sha256: f1de8e4f0490d35ba0af9f6e508c4d7ebc7aa675c3e65670cf0a19da8b8e6745
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Tableau Cloud connector - Microsoft 365 Copilot connectors

The Tableau Cloud Microsoft 365 Copilot connector integrates Tableau Cloud content into Microsoft 365 experiences, including Copilot, Copilot Search, and Microsoft Search. This article provides troubleshooting information for common errors that you might encounter when you deploy the Tableau Cloud connector.

## Tableau Cloud connector troubleshooting

The following table lists common errors and troubleshooting steps.

| Deployment step | Error or message | Possible reason | Resolution |
| --- | --- | --- | --- |
| Connection settings | Can't authenticate with the data source. | The Tableau Cloud instance URL is incorrect, or authentication values are invalid. | Verify the Tableau Cloud site URL format and confirm that User, connected app client ID, connected app secret ID, and connected app secret key values are correct. |
| Connection settings | Don't have permission to access this data source. | The Tableau Cloud account or connected app doesn't have sufficient permissions to access sheets. | Use a Tableau Cloud site admin account, confirm the connected app is enabled, regenerate secret values if needed, and verify access to target projects and sheets. |
