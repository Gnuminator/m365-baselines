---
source: https://learn.microsoft.com/sharepoint/transition-from-previous-sync-client
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SvbN/L9VWbCjONxg5vci+hfAAco="
last_modified: Fri, 04 Dec 2026 19:28:36 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/transition-from-previous-sync-client
sha256: 2860753c39050e98780d062139bab4c0cf0276b8c0a49ee77e305e7ca03e4ede
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Transition from the previous OneDrive for Business sync app - SharePoint in Microsoft 365

Important

Support for the previous OneDrive sync app (Groove.exe) ended on January 11, 2021. As of February 1, 2021, users can no longer sync OneDrive or SharePoint files in Microsoft 365 by using Groove.exe. Groove.exe will continue to work only for files in SharePoint Server.

This article is for global and SharePoint admins who want to transition their users off of the previous OneDrive sync app (Groove.exe) so that they sync with only the new OneDrive sync app (OneDrive.exe).

If you're not an IT admin, to learn how to begin syncing files using the new OneDrive sync app, see [Sync files with the new OneDrive sync app in Windows](https://support.office.com/article/615391c4-2bd3-4aae-a42a-858262e42a49).

Note

If your organization never used the previous OneDrive sync app, or had fewer than 250 licensed Office 365 users in June 2016, your users are already using the new OneDrive sync app to sync files in OneDrive and SharePoint.

## Syncing files with OneDrive sync app to OneDrive sync app

When users who are syncing files with the previous OneDrive sync app (Groove.exe) sign in to the new OneDrive sync app (OneDrive.exe), the following things happen:

- If the new OneDrive sync app can take over syncing a library, the previous sync app stops syncing it,, and the new OneDrive sync app takes over syncing it without redownloading the content. If the new OneDrive sync app can't sync the library, the previous sync app continues to sync it. If a library requires checkout or has required columns or metadata, it's synced read-only.
- The previous sync app stops running and removes itself from automatic startup, unless it's still syncing libraries that the new OneDrive sync app can't sync.

When SharePoint libraries begin syncing with the new OneDrive sync app, the folder hierarchy that appears in File Explorer may be simplified.

## Limits

The following library types aren't yet supported by the new OneDrive sync app, and won't transition from the previous sync app:

- On-premises locations in SharePoint Server 2016 or earlier. [Learn about using the OneDrive sync app with SharePoint Server 2019](/en-us/SharePoint/install/configure-syncing-with-the-onedrive-sync-app)
- SharePoint libraries that people from other organizations shared that your users are syncing with the previous sync app.

For more info about sync restrictions and limitations, see [Invalid file names and file types in OneDrive and SharePoint](https://support.office.com/article/64883a5d-228e-48f5-b3d2-eb39e07630fa)

## Requirements

To transition users off of the previous sync app, first make sure users have:

- Windows 10, Windows 8.1, Windows 8, or Windows 7.
- A current version of the new OneDrive sync app installed. For info about deploying the new OneDrive sync app, see [Deploy OneDrive apps using Microsoft Endpoint Configuration Manager](deploy-on-windows). OneDrive.exe must be deployed and configured before you try the takeover command. [Download the latest version of the new OneDrive sync app that's fully released to production](https://go.microsoft.com/fwlink/p/?linkid=844652). To learn about the versions that are rolling out to different rings, see [New OneDrive sync app release notes](https://support.office.com/article/845dcf18-f921-435e-bf28-4e24b95e5fc0).
- The following versions of Office or higher installed. For info about deploying Office, see [Choose how to deploy Microsoft 365 Apps for enterprise](/en-us/deployoffice/plan-microsoft-365-apps). Make sure you don't install the previous OneDrive sync app. For info, see [Changes to OneDrive sync app deployment in Office Click-to-Run](exclude-or-uninstall-previous-sync-client).

    | Office version | Minimum version |
    | --- | --- |
    | Microsoft 365 Apps for enterprise | 16.0.7167.2\* |
    | Office 2016 MSI | 16.0.4432.1\* |
    | Office 2013 MSI/C2R | 15.0.4859.1\* |

    Note

    If any users have Office 2010 installed, we strongly recommend removing the SharePoint Workspace component. If users previously set up SharePoint Workspace (even if they're no longer using it), it will cause problems syncing team sites. Before starting OneDrive Setup, either [Uninstall Office from a PC](https://support.office.com/article/9dd49b83-264a-477a-8fcc-2fdf5dbf61d8#OfficeVersion=2010) or modify the installation. To do this by running Setup, first create the following XML file:

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <Configuration Product="ProPlus">
       <Display Level="none" CompletionNotice="no" SuppressModal="yes" NoCancel="yes" AcceptEula="yes" />
       <Logging Type="standard" Path="C:\Windows\temp\" Template="MicrosoftSharePointWorkspaceSetup(*).txt" />
       <Setting Id="SETUP_REBOOT" Value="Never" />
       <OptionState Id="GrooveFiles" State="absent" Children="force" />
    </Configuration>
    ```

    Then run Setup:

    ```console
    Setup.exe /modify ProPlus /config RemoveSharepointDesigner.xml
    ```

    For more info, see [Setup command-line options for Office 2010](/en-us/previous-versions/office/office-2010/cc178956%28v=office.14%29) and [Config.xml file in Office 2010](/en-us/previous-versions/office/office-2010/cc179195%28v=office.14%29).
- The latest [Rights Management Service (RMS) client](https://aka.ms/odirm) if you want users to be able to sync IRM-protected SharePoint document libraries and OneDrive locations.

## Configure takeover

When the required software is installed on your users' computers, you can configure automatic takeover of syncing silently ([review the prerequisites and steps](use-silent-account-configuration)), and then [use this policy](use-group-policy#silently-sign-in-users-to-the-onedrive-sync-app-with-their-windows-credentials).

After you install and configure OneDrive.exe, Groove.exe should no longer be able to sync. If the takeover didn't succeed, or your users are stuck in a hybrid state (some content syncing with OneDrive.exe and some with Groove.exe), try running: `%localappdata%\Microsoft\OneDrive\OneDrive.exe /takeover`.

Tip

Make sure to run the command in a user context, rather than as admin, or the error "OneDrive.exe cannot be run with Admin privileges" appears. To affect all users on the computer, configure the command to run on every user account so it will run for any user who signs in.

If the takeover didn't succeed, the previous OneDrive sync app (Groove.exe) may be an older version that can't successfully transition to the new client. To patch the previous sync app, update groove-x in [Office 2016](/en-us/officeupdates/msp-files-office-2016) or [Office 2013](/en-us/officeupdates/msp-files-office-2013), and then try again.
