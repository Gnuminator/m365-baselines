---
source: https://learn.microsoft.com/entra/identity/hybrid/accidental-deletes
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "WKPZLlLBUOpC0ZlABLk4hDc5cqE="
last_modified: Sat, 05 Dec 2026 09:53:54 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/accidental-deletes
sha256: 3abfddfffde376325cb348cb3e75c591e27e28f7a8110bf2ca2e296aa5b25874
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure accidental deletion prevention with Active Directory - Microsoft Entra ID

When installing either cloud sync or Microsoft Entra Connect, this feature is enabled by default and configured to not allow an export with more than 500 deletes. This feature is designed to protect you from accidental configuration changes and changes to your on-premises directory that would affect many users and other objects.

You can change the default behavior and tailor it to your organizations needs.

## Configure accidental delete prevention with cloud sync

To use the new feature, follow the steps below.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../role-based-access-control/permissions-reference#hybrid-identity-administrator).
2. Browse to **Entra ID** &gt; **Entra Connect** &gt; **Cloud sync**.

    [![Screenshot that shows the Microsoft Entra Connect Cloud Sync home page.](../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png)](../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png#lightbox)

1. Under **Configuration**, select your configuration.
2. Select **View default properties**.
3. Click the pencil next to **Basics**
4. On the right, fill in the following information.
    - **Notification email** - email used for notifications
    - **Prevent accidental deletions** - check this box to enable the feature
    - **Accidental deletion threshold** - enter the number of objects to stop synchronization and send a notification

For more information, see [Accidental delete prevention with cloud sync](cloud-sync/how-to-accidental-deletes)

## Configure accidental delete prevention with Microsoft Entra Connect

The default value of 500 objects can be changed with PowerShell using `Enable-ADSyncExportDeletionThreshold`, which is part of the [AD Sync module](connect/reference-connect-adsync) installed with Microsoft Entra Connect. You should configure this value to fit the size of your organization. Since the sync scheduler runs every 30 minutes, the value is the number of deletes seen within 30 minutes.

For more information, see [Accidental delete prevention with Microsoft Entra Connect](connect/how-to-connect-sync-feature-prevent-accidental-deletes).
