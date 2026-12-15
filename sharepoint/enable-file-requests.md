---
source: https://learn.microsoft.com/sharepoint/enable-file-requests
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KnprTxhRCO5o96PpmsqjIbKqgjE="
last_modified: Fri, 04 Dec 2026 07:33:11 GMT
learn_updated_at: 2026-05-07T18:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/enable-file-requests
sha256: ace117c025d9d45559c8672b6de5e8a0a674b76587fb9450beccf00e5ee5190f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable File Requests in SharePoint or OneDrive - SharePoint in Microsoft 365

By using the [file request feature](https://support.microsoft.com/office/create-a-file-request-f54aa7f8-2589-4421-b351-d415fc3b83af) in OneDrive or SharePoint, users can request files by sending a link where others can upload files. When users upload files, they can't view, edit, delete, or download files in the folder or see who else uploaded.

Admins can manage the **Request files** feature through the SharePoint Online Management Shell.

Important

File request is only available if:

- You're using OneDrive for work or school.
- The admin [enabled **Anyone** links](/en-us/sharepoint/turn-external-sharing-on-or-off).
- Folder permissions are set to **View, edit, and upload** for **Anyone** links.
- **Allow only specific security groups** isn't enabled.
- Not available for Office 365 operated by 21Vianet, OneDrive for home, or Office 365 Germany.

Note

Disabling **Anyone** links also disables **Request files** on SharePoint and OneDrive.

## Enable or disable request files for SharePoint

To manage **Request files** for SharePoint:

1. Ensure [**Anyone** links are enabled at the organization level](/en-us/sharepoint/turn-external-sharing-on-or-off#change-the-organization-level-external-sharing-setting).
2. Set folder permissions to **View, edit, and upload** or **View and upload**.
3. Verify `CoreRequestFilesLinkEnabled` is **True** through the SharePoint Online Management Shell:

    - Run `Get-SPOTenant`.
    - If not set to **True**, use `Set-SPOTenant -CoreRequestFilesLinkEnabled $True`.
4. (Optional) Set link expiration by using `Set-SPOTenant -CoreRequestFilesLinkExpirationInDays`.

## Enable or disable request files for OneDrive

To manage **Request files** for OneDrive:

1. Enable [**Anyone** links](/en-us/sharepoint/turn-external-sharing-on-or-off#change-the-organization-level-external-sharing-setting).
2. Set folder permissions to **View, edit, and upload** or **View and upload**.
3. Configure **Anyone** links for OneDrive at the tenant level.
4. Verify `OneDriveRequestFilesLinkEnabled` is **True** via the SharePoint Online Management Shell:

    - Run `Get-SPOTenant`.
    - If not set to **True**, use `Set-SPOTenant -OneDriveRequestFilesLinkEnabled $True`.
5. (Optional) Set link expiration using `Set-SPOTenant -OneDriveRequestFilesLinkExpirationInDays`.

## Enable or disable request files per site

To manage **Request files** for a specific site:

1. Ensure [**Anyone** links are enabled](/en-us/sharepoint/turn-external-sharing-on-or-off#change-the-organization-level-external-sharing-setting).
2. Set folder permissions to **View, edit, and upload** or **View and upload**.
3. Verify `RequestFilesLinkEnabled` is **True** via the SharePoint Online Management Shell:

    - Run `$r=Get-SPOSite -Identity <SiteURL> -Detailed`.
    - If not set to **True**, use `Set-SPOSite -RequestFilesLinkEnabled $True`.
4. (Optional) Set link expiration using `Set-SPOSite -RequestFilesLinkExpirationInDays`.

For more information on file requests, see [Create a file request](https://support.microsoft.com/office/create-a-file-request-f54aa7f8-2589-4421-b351-d415fc3b83af).
