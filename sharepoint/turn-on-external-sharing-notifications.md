---
source: https://learn.microsoft.com/sharepoint/turn-on-external-sharing-notifications
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/NHtZBLFwHnlM5w7Wnh1qIgjknE="
last_modified: Fri, 04 Dec 2026 02:39:34 GMT
learn_updated_at: 2026-05-07T18:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/turn-on-external-sharing-notifications
sha256: 87842f73c2fd03b7545d6ab6901af78c7a795ff84ae066f508f06c71387adadc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Turn on OneDrive file activity notifications - SharePoint in Microsoft 365

By default, users receive notifications about file activity in OneDrive and SharePoint. These notifications appear across apps and devices. For example, the service sends notifications through the Firebase Cloud Messaging service to the Office mobile app for Android or the Apple Push Notification service to the Office mobile app for iOS. It also sends notifications to the OneDrive sync app for Windows or Mac. As a global or SharePoint admin in Microsoft 365, you can turn off these notifications for all users for compliance purposes. If you allow these notifications, users can select to turn them off app by app where they don't want them.

Note

Currently, the service sends notifications to users when files are shared with them. Later, it sends notifications when people @mention the user in a comment. Other notifications might be added in the future.

## Allow or block notifications

1. Go to [**Settings** in the new SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185072), and sign in with an account that has [admin permissions](/en-us/sharepoint/sharepoint-admin-role) for your organization.
2. Select the **Notifications** setting for OneDrive.
3. Select or clear **Allow notifications**.

You can also control this setting in PowerShell by using [Set-SPOTenant -NotificationsInOneDriveForBusinessEnabled](/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant).

The **Notifications** page of the OneDrive admin center includes three other settings under **Email OneDrive owners when**:

- Other users invite more external users to shared files. You can control this setting by using [Set-SPOTenant -NotifyOwnersWhenItemsReshared](/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant).
- External users accept invitations to access files. (This setting no longer works for the new sharing experience that appears in most places.)
- An anonymous access link is created or changed. You can control this setting by using [Set-SPOTenant -OwnerAnonymousNotification](/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant).
