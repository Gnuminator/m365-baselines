---
source: https://learn.microsoft.com/sharepoint/notifications
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qCntcaxWa7maYWhU9R61X0ObnCU="
last_modified: Fri, 04 Dec 2026 02:38:16 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/notifications
sha256: 77d1414774b63768cfbe3a168e823da9882fab1c5de75c40f2d0ad9348a0a851
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Control notifications in the SharePoint mobile app - SharePoint in Microsoft 365

By default, SharePoint mobile app users can receive notifications about site activity. The service sends these notifications through the Firebase Cloud Messaging service for Android or the Apple Push Notification service for iOS. As a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) and [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365, you can turn off these notifications for all users for compliance purposes. If you allow these notifications, users can select to turn them off.

Currently, notifications are sent for the following activities:

- SharePoint news published (users receive these based on relevancy)
- Page comment (sent to the page author)
- Page comment reply (sent to the page author and the author of the comment that is being replied to)
- Page comment mention (sent to person @ mentioned)
- Page like (sent to the page author)

Other notifications might be added in the future.

Note

Notifications aren't available for the US government environments or Office 365 operated by 21Vianet (China).

## Allow or block notifications

1. Go to [**Settings** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185072), and sign in with an account that has [admin permissions](/en-us/sharepoint/sharepoint-admin-role) for your organization.
2. Select the **Notifications** setting for SharePoint.
3. Select or clear **Allow notifications**.

You can also control this setting in PowerShell by using [Set-SPOTenant -NotificationsInSharePointEnabled](/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant).
