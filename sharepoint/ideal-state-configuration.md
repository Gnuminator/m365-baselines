---
source: https://learn.microsoft.com/sharepoint/ideal-state-configuration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "h7q3psEdDts/2onzoMdN5Zjh7jg="
last_modified: Fri, 04 Dec 2026 07:00:20 GMT
learn_updated_at: 2026-03-27T20:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/ideal-state-configuration
sha256: 7d4f7b4f4efc69bcdd130b5aab1fcea6a39620f7663488f2656a78a63a884368
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Recommended sync app configuration - SharePoint in Microsoft 365

For the best performance, reliability, and user experience, follow these "ideal state" recommendations when you configure the OneDrive sync app.

## Updates and rings

- **Allow access to oneclient.sfx.ms and g.live.com**. Computers must be able to reach these URLs to apply updates and bug fixes, and enable or disable features. Updates are installed automatically; so, you don't need to package and deploy them. Because OneDrive runs in the background, updates are also installed silently and don't affect users.
- **Use the Insiders and Production rings**. Select several people in your IT department as early adopters to join the Insiders ring and receive features early. Leave everyone else in the organization on the default Production ring to ensure they receive bug fixes and new features in a timely fashion. This recommendation applies even if you are on the Semi-Annual Enterprise Channel for Windows and Office. For more information about the rings, see [Sync app update process](sync-client-update-process). To set the update ring on Windows, see [Set the sync app update ring](use-group-policy#set-the-sync-app-update-ring). To set it on Mac, see [Deploy and configure the new OneDrive sync app for Mac](deploy-and-configure-on-macos#tier).

## Windows Notification Service

- **Make sure connection to the service is enabled**. Work with your network team to ensure proxies:

    - Allow network traffic to bypass \*.wns.windows.com
    - Avoid HTTPS decryption for \*.wns.windows.com

        This requirement applies to both Windows and Mac. [See the complete list of required URL and IP address ranges](/en-us/office365/enterprise/urls-and-ip-address-ranges#sharepoint-online-and-onedrive-for-business).

## Files On-Demand and Storage Sense

- **Keep Files On-Demand enabled**. OneDrive Files On-Demand helps users access all their files (individual or shared) without having to download them and use storage space. This setting is on by default for Windows 10 and Mac. To check this setting for Windows, see [Use OneDrive Files On-Demand](use-group-policy#use-onedrive-files-on-demand). To check it for Mac, see [Deploy and configure the new OneDrive sync app for Mac](deploy-and-configure-on-macos).
- **Use Storage Sense policies on PCs**. These policies let you automatically clean up "locally available" files users haven't explicitly pinned as "always available." For additional information, see [More info about Storage policies](/en-us/windows/client-management/mdm/policy-csp-storage).

## Silent account configuration

- **Silently configure user accounts on PCs**. When you enable the silent account configuration policy, users are signed in automatically; so, they don't need to open OneDrive or enter their password. For more information, see [Use silent account configuration](use-silent-account-configuration).

## Application start-up

- **Start OneDrive automatically when signing in to Windows**. When you enable the autostart configuration policy, OneDrive will automatically start every time users sign in to Windows. For more information, see [Start OneDrive automatically when signing in to Windows](use-group-policy#start-onedrive-automatically-when-signing-in-to-windows).

## Known Folder Move

Windows users are familiar and comfortable with saving files to their desktop, documents, and pictures folders from years of developing it as a habit. When you redirect and move these folders to OneDrive, users can continue saving files to these locations, and they're backed up and available from any device. For more information, see [Redirect known folders](redirect-known-folders).

- **On new PCs, enable the silent policy**. [Silently move Windows known folders to OneDrive](use-group-policy#silently-move-windows-known-folders-to-onedrive)
- **On existing PCs, gradually enable the prompt and/or silent policy**. [About the Known Folder Move Group Policy objects](redirect-known-folders#about-the-known-folder-move-policies)

## Office integration

- **Keep Office file collaboration enabled** Office uses differential sync to sync only changes instead of the entire file each time. This makes sync faster and reduces network bandwidth. For information about this setting for Mac, see [Deploy and configure the new OneDrive sync app for Mac](deploy-and-configure-on-macos).

    Note

    As of May 2025, the coauthoring and in-app sharing of Office files setting is enabled by default for all tenants. If this setting is disabled, Office file collaboration is turned off, and when file conflicts occur, both versions of the file are kept. If the setting isn't previously disabled by organizations, end users shouldn't experience any changes.

## Offline mode

- **Keep offline mode enabled** With offline mode, users can work with OneDrive in the web in low or no internet situations. This setting is on by default on Windows and Mac. For more info, see [Prevent users from getting silently signed in to offline experiences on the web](lists-sync-policies#prevent-users-from-getting-silently-signed-in-to-offline-experiences-on-the-web), [Prevent users at your organization from enabling offline mode in OneDrive on the web](use-group-policy#prevent-users-at-your-organization-from-enabling-offline-mode-in-onedrive-on-the-web), and [Prevent users at your organization from enabling offline mode in OneDrive on the web for libraries and folders that are shared from other organizations](use-group-policy#prevent-users-at-your-organization-from-enabling-offline-mode-in-onedrive-on-the-web-for-libraries-and-folders-that-are-shared-from-other-organizations). For info about this setting for Mac, see [DisableOfflineMode](deploy-and-configure-on-macos#disableofflinemode) and [DisableOfflineModeForExternalLibraries](deploy-and-configure-on-macos#disableofflinemodeforexternallibraries).

## Shortcuts to shared folders

Users have two options when syncing files in SharePoint libraries and Teams. They can

- [Add shortcuts to libraries and folders to their OneDrive](https://support.microsoft.com/office/d66b1347-99b7-4470-9360-ffc048d35a33).
- [Use the Sync button in the document library](https://support.microsoft.com/office/6de9ede8-5b6e-4503-80b2-6190f3354a88).

It's recommended to use shortcuts instead of using the Sync button. Shortcuts are more performant because rather than syncing the entire library, only the specific folder is synced. Additionally, because the shortcuts are added to a user's OneDrive rather than to the device, it's easier to access content across all devices.

If you're an admin and want to hide the Sync button in document libraries, use the following PowerShell command:

Set-SPOTenant -HideSyncButtonOnTeamSite $true

## Sync reports

The [OneDrive sync reports in the Apps Admin Center](sync-health) provides you with sync health reports for tracking relevant health issues and advisories, checking the sync status and app version of individual devices, and monitoring Known Folder Move roll out. You must enable this setting on the devices from which you want to get reports. For more info, see [Enable sync health reporting for OneDrive](use-group-policy#enable-sync-health-reporting-for-onedrive). For info about this setting for Mac, see [Deploy and configure the new OneDrive sync app for Mac](deploy-and-configure-on-macos).
