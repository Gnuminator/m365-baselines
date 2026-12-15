---
source: https://learn.microsoft.com/sharepoint/sharepoint-sync
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "prKecwouqUMgpqqoXgNz8Bzw1dE="
last_modified: Fri, 04 Dec 2026 04:50:21 GMT
learn_updated_at: 2026-06-29T03:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sharepoint-sync
sha256: 459dd844c55562b6585a60993f62f7b3387ffaafe8257301ef391e84800a5ea3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sync in SharePoint and OneDrive - SharePoint in Microsoft 365

When users install the OneDrive sync app for Windows or Mac, and sync the files on a team site, they can work with the files in File Explorer or Finder. They can also easily save files to the team site from the programs they use.

If the user adds, changes, or deletes files and folders on the site, the changes also apply to the files and folders of the user's computer and vice versa.

To upload files to the team site, users can copy or move them to the site in File Explorer or Finder. They can also use File Explorer or Finder to easily organize the document library by creating new folders, and moving and renaming files and folders. All these changes sync automatically.

Windows 10 devices come with the OneDrive sync app installed. Office 2016 and later installations also have the sync app installed.

## SharePoint file sync and OneDrive shortcuts

Users have two options when syncing files in SharePoint libraries and Teams. They can

- [Add shortcuts to libraries and folders to their OneDrive](https://support.microsoft.com/office/d66b1347-99b7-4470-9360-ffc048d35a33).
- [Use the Sync button in the document library](https://support.microsoft.com/office/6de9ede8-5b6e-4503-80b2-6190f3354a88).

## Deciding between OneDrive sync options

Both OneDrive shortcuts and OneDrive Sync options allow essentially the same thing-users can access files on their local computer in Explorer or Finder.

However, adding OneDrive shortcuts allows content to be accessed on all devices, whereas sync is related to a specific device. Additionally, OneDrive shortcuts offer improved performance versus using the sync button.

We recommend using OneDrive shortcuts as the more versatile option.

### Turn off OneDrive sync for SharePoint libraries

You can turn off OneDrive sync from all the SharePoint libraries in your organization with SharePoint Online Management Shell.

To turn off OneDrive sync from all the SharePoint libraries in your organization:

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall "SharePoint Online Management Shell."
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online). by using this [Set-SPOTenant](/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant) PowerShell cmdlet to remove the OneDrive sync button:
3. Run the following cmdlets:

    ```PowerShell
    Set-SPOTenant -HideSyncButtonOnTeamSite $true
    ```

Removing the sync button blocks new syncs from being started but doesn't affect existing syncs.
