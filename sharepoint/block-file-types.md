---
source: https://learn.microsoft.com/sharepoint/block-file-types
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZXjBGTmlsXaaUgTsG3JAEcBqBU0="
last_modified: Fri, 04 Dec 2026 12:49:42 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/block-file-types
sha256: 56d100591a6a58fd66b37c1c8660438571b75fc08b64fc38b64aca6464ea5e6f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Block syncing of specific file types - SharePoint in Microsoft 365

You can prevent users from uploading specific file types when they sync their OneDrive files.

This setting prevents file types from being uploaded but not downloaded. If users already blocked file types in their OneDrive, the files sync to their computer, but any changes they make on their computer aren't uploaded.

Note

The OneDrive sync app doesn't sync .tmp and .ini files.

## To block uploading of specific file types

1. Go to [Settings in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185072), and sign in with an account that has [admin permissions](/en-us/sharepoint/sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Sharing page.
2. Select **Sync**.

    ![Sync settings in the SharePoint admin center](sharepointonline/media/sp-sync-settings.png)
3. Select the **Block upload of specific file types** check box.
4. Enter the file name extensions you want to block, for example: **exe** or **mp3**.

    Important

    Don't include the periods with the extensions, or any other punctuation, spaces, or special characters.
5. Select **Save**.

    Note

    When you configure this setting, it takes approximately 8 hours for the OneDrive sync app to detect it and apply the change.

For info about setting this sync app restriction by using PowerShell, see [Set-SPOTenantSyncClientRestriction](/en-us/powershell/module/sharepoint-online/set-spotenantsyncclientrestriction). For info about using a policy to block upload of specific files, see [Exclude specific kinds of files from being uploaded](use-group-policy#exclude-specific-kinds-of-files-from-being-uploaded).
