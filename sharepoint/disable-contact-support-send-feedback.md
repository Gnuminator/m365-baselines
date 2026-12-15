---
source: https://learn.microsoft.com/sharepoint/disable-contact-support-send-feedback
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0S9/cksA8RsdMD+loL4AAZTjJqA="
last_modified: Fri, 04 Dec 2026 19:27:13 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/disable-contact-support-send-feedback
sha256: 4febb2302490c3186d335504339255201ad47af63131fe6dd33b77a93e8764df
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prevent users from contacting Microsoft directly - SharePoint in Microsoft 365

Note

- The ability of OneDrive users to contact Microsoft directly in the form of support requests is disabled before end of calendar year 2022.  Only an administrator is able to open a support request with Microsoft.
- Users can still send feedback as usual on the OneDrive app on Windows, Mac, iOS, and Android devices.
- For **Windows and Mac**: 'Contact support' is disabled in future updates and for existing or old versions, it doesn't let you create a service request.
- For **Android**: 'Report a Problem' creates a feedback item instead of a service request.
- For **iOS**: 'Ask for help' will be disabled in future updates and for existing or old versions, you're unable to create a service request. 'Report a Problem' creates a feedback item instead of a service request.

The OneDrive sync app (OneDrive.exe) allows users to contact Microsoft directly from within the app. Users can:

- Create a support ticket by selecting **Get help** and then selecting the **Contact support** link in the help pane.
- Send positive or negative feedback directly to Microsoft by selecting **Send feedback**.

![The Get help and Send feedback commands](sharepointonline/media/img1-4717638.png)

As a SharePoint Administrator, you can disable the support features to prevent people in your organization from contacting Microsoft directly.

If you disable these features, users can still select **Get help** and view help articles, but the **Contact support** link no longer appears.

The following screenshots show the changes after you disable the support features.

![The Get help and Feedback commands](sharepointonline/media/img2-4717638.png)

![The help pane](sharepointonline/media/img3-4717638.png)

Note

If you disable "Contact support" and "Send feedback" but allow users to sync personal accounts, they can still contact support and send feedback directly to Microsoft from the OneDrive sync app when they're signed in with their personal account.

## Disable "Contact support" and "Send feedback" in Windows

To disable these features in Windows, you can:

- Use the [Set-SPOTenantSyncClientRestriction](/en-us/powershell/module/sharepoint-online/set-spotenantsyncclientrestriction) in Microsoft PowerShell
- Edit the registry

### Use PowerShell

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall "SharePoint Online Management Shell."
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. Run the following command:

    ```PowerShell
    Set-SPOTenantSyncClientRestriction -DisableReportProblemDialog $true
    ```

### Edit the registry

Follow these steps to disable the features on a PC by editing the registry.

Important

Follow the steps in this section carefully. Serious problems might occur if you modify the registry incorrectly. Before you modify it, [back up the registry for restoration](https://support.microsoft.com/help/322756/how-to-back-up-and-restore-the-registry-in-windows) in case problems occur.

1. In Registry Editor, locate the following subkey: **HKEY\_CURRENT\_USER\Software\Microsoft\OneDrive**
2. Right-click **OneDrive**, select **New**, and then select **DWORD (32-bit) Value**.
3. Enter `DisableReportProblemDialog` for the name.
4. Right-click the new registry key, enter **1** for **Value data**, and then select **OK**.

## Disable "Contact support" and "Send feedback" on Mac

To disable the features in the OneDrive sync app for Mac, add a preference to defaults.

For the standalone Mac sync app: `defaults write com.microsoft.OneDrive DisableReportProblemDialog 1`

For the Mac sync app installed through the Mac App Store:

`defaults write com.microsoft.OneDrive-mac DisableReportProblemDialog 1`
