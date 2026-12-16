---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wgIvpr41AmQedh5kIM0wi+16GIQ="
last_modified: Sat, 05 Dec 2026 08:29:33 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/guru-troubleshooting
sha256: 5b10d8b7925b0e7496f3bbe1bd16f34f8e90b404689cb5c975167ba755ae18d6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Guru connector - Microsoft 365 Copilot connectors

The Guru Microsoft 365 Copilot connector integrates Guru content into Microsoft 365, allowing Copilot and Microsoft Search to surface relevant Guru Cards directly within apps like Teams, Outlook, and SharePoint. This article provides troubleshooting information for common errors that you might encounter when you deploy the Guru connector.

For general deployment steps, see [Deploy the Guru connector](guru-deployment).

## Guru connector troubleshooting

The following table lists common errors and troubleshooting steps.

| Deployment step | Error or error message | Possible reason or troubleshooting |
| --- | --- | --- |
| Connection settings | Can't authenticate with the data source. | Incorrect Guru account or credentials. Verify that the Guru admin account and user token are correct. |
| Select properties | No error message and no preview results. | Verify that your [GQL query](https://developer.getguru.com/docs/guru-query-language) is valid. |
| Permissions sync | Permission changes not reflected immediately. | Updates to users or groups governing access permissions are synced in full crawls only. Incremental crawls don't currently support processing updates to permissions. Wait for the next full crawl or trigger one manually if needed. |
| Identity mapping | Users can't access expected content. | If Guru user email IDs don't match Microsoft Entra ID UPNs, configure identity mapping. See [Map your non-Entra ID identities](/en-us/microsoft-365/copilot/connectors/map-non-entra-id). |
| Content indexing | Some cards are missing from search results. | Only cards outside personal spaces are indexed by default. Review content filters and ensure the Guru Query Language filter is set correctly. |
