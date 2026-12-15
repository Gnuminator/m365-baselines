---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/display-a-custom-url-message-when-users-try-to-run-a-blocked-application
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zmdNhuqUhlu+mXvVmIs4QMAzRLo="
last_modified: Fri, 04 Dec 2026 15:57:42 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/display-a-custom-url-message-when-users-try-to-run-a-blocked-application
sha256: aedc812db0e4f50a499d924c12d09e43d3c625c5848a81fe0bbac6bf0aa33641
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Display a custom URL message when users try to run a blocked app

This article for IT professionals describes the steps for displaying a customized message to users when an AppLocker policy blocks an app.

With the help of Group Policy, AppLocker can be configured to display a message with a custom URL. You can use this URL to redirect users to a support site that contains info about why the user received the error and which apps are allowed. If you don't display a custom message when an app is blocked, the default AppLocker block message is displayed as-is.

To complete this procedure, you must have the **Edit Setting** permission to edit a GPO. By default, members of the **Domain Admins** group, the **Enterprise Admins** group, and the **Group Policy Creator Owners** group have this permission.

## To display a custom URL message when users try to run a blocked app

1. On the **Start** screen, type **gpmc.msc** to open the Group Policy Management Console (GPMC).
2. Navigate to the Group Policy Object (GPO) that you want to edit.
3. Right-click the GPO, and then select **Edit**.
4. In the console tree under **Policies\Administrative Templates\Windows Components**, select **File Explorer**.
5. In the details pane, double-click **Set a support web page link**.
6. Select **Enabled**, and then type the URL of the custom Web page in the **Support Web page URL** box.
7. Select **OK** to apply the setting.
