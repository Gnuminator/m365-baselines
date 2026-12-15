---
source: https://learn.microsoft.com/sharepoint/sync-process
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tLrf8LBrrklKJl1wXed0Db/vjbM="
last_modified: Fri, 04 Dec 2026 02:52:31 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sync-process
sha256: f0c367f44b5e047708218baaabc1344eb7513a883b882dc6641a70d695d3077b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How sync works - SharePoint in Microsoft 365

This article gives you an overview of how sync works in Microsoft OneDrive. It helps you understand the logic behind how information flows between applications, how the technologies work together, and how data is secured.

[Download the PDF](https://go.microsoft.com/fwlink/p/?LinkId=829044)

![Illustration of the sync process](sharepointonline/media/sync-process-infographic.png)

## How information flows

The OneDrive sync app uses [Windows Push Notification Services](/en-us/windows/uwp/design/shell/tiles-and-notifications/windows-push-notification-services--wns--overview) (WNS) to sync files in real time. WNS informs the sync app whenever a change actually happens, eliminating redundant polling and saving on unnecessary computing power.

Here's how it works:

- A change occurs in Microsoft 365.
- WNS alerts the sync app of the change.
- OneDrive adds it to the Internal Server Changes Queue.

    - Any metadata changes happen immediately, like renaming or deleting files.
    - Downloading content also starts a specific session with the client.
- Microsoft 365 has metadata pointers directing it through Microsoft Azure.
- The changes are processed in the order they're received.

The previous OneDrive sync app (Groove.exe) used a polling service to check for changes on a predetermined schedule. Polling can lead to system lag and slowness because it requires a significant amount of computing power. Using WNS is a significant enhancement.

## Authentication protocols

The authentication protocols depend on which version of SharePoint you're using.

- SharePoint Server 2019 uses NTLM.
- SharePoint in Microsoft 365 uses FedAuth.

## Syncing different file types

OneDrive handles sync differently depending on the type of file.

For Office 2016 and Office 2019 files, OneDrive collaborates directly with the specific apps to ensure data are transferred correctly. If the Office desktop app is running, it handles the syncing. If it isn't running, OneDrive will.

For other types of files and folders, items smaller than 8 MB are sent inline in a single HTTPS request. Anything 8 MB or larger is divided into file chunks and sent separately one at a time through a [Background Intelligent Transfer Service](/en-us/windows/desktop/Bits/background-intelligent-transfer-service-portal) (BITS) session. Other changes are batched together into HTTPS requests to the server.

## The underlying technologies

The OneDrive sync app uses the following to sync files:

- To find new changes and upload information: `https://<tenant_name, i.e. contoso>-my.sharepoint.com/personal/<user_contoso_onmicrosoft_com>/_api/SPFileSync/sync/<default document library ID GUID>/`
- To download items: `https://<tenant_name, i.e. contoso>-my.sharepoint.com/personal/<user_contoso_onmicrosoft_com>/_layouts/15/download.aspx`
- To discover the sites and organizations a user can access: `https://odc.officeapps.live.com/odc/servicemanager/userconnected`

## Security and encryption

File chunks are stored in multiple containers in Azure, each of which is given a unique key. Each key is required to reassemble the complete file. There's also a separate master key encrypting each file chunk key, ensuring the data remain secure even when not moving.

## Related topic

- [SharePoint Authentication in Microsoft 365](/en-us/sharepoint/authentication)
