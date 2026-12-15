---
source: https://learn.microsoft.com/sharepoint/retention-and-deletion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gsrmwTtnv2q1dnA6TuDGl4gl9f4="
last_modified: Fri, 04 Dec 2026 03:19:37 GMT
learn_updated_at: 2026-06-23T18:10:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion
sha256: 4788ae0c55e454c618c9c05130a92119da0310277b7f0b454ad81275406ab9b3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OneDrive retention and deletion - SharePoint in Microsoft 365

This article describes how you can manage a user's OneDrive when you delete the user's Microsoft 365 account for your organization, and what steps happen automatically.

Important

All OneDrive accounts that don't have a valid OneDrive license are automatically archived on their 93rd unlicensed day. Retention settings, retention policies, eDiscovery, and all holds are still honored while an unlicensed account is in the paid archive state. After 12 month of Unpaid storage/archive the OneDrive Data might be deleted regardless of Retention settings, retention policies, eDiscovery, and all holds. For more info, see [Manage unlicensed OneDrive user accounts](unlicensed-onedrive-accounts).

## Deleting a user from the Microsoft 365 admin center

When you delete a user from the Active users page in the Microsoft 365 admin center, you can choose what you want to do with the user's product licenses, email, and OneDrive. For more info, see [Delete a user from your organization](/en-us/office365/admin/add-users/delete-a-user).

![Panel for deleting a user from the Microsoft 365 admin center](sharepointonline/media/delete-user-m365.png)

If you give another user access to the OneDrive, that user has 30 days by default to access and download the files they want to keep. (To change the retention time, see [Set the OneDrive retention for deleted users](set-retention)).

## Configure automatic access delegation

By default, when a user is deleted, the user's manager is automatically given access to the user's OneDrive. Follow these steps to confirm that this automatic access delegation is enabled for your organization, and to set a secondary owner in case a user doesn't have a specified manager. If access delegation is disabled or a manager or secondary owner isn't set for a user, no one has automatic access when the user is deleted or be warned that the OneDrive will be deleted. For guidance on transferring files securely when an employee leaves, see [Simplified file transfer for departing employees](https://support.microsoft.com/office/simplified-file-transfer-for-departing-employees-125a47a6-2a93-42e8-88ac-241ca5c1b118).

1. Go to [More features in the new SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185077), and sign in with an account that has [admin permissions](/en-us/sharepoint/sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the More features page.
2. Under **User profiles**, select **Open**.
3. Under **My Site Settings**, select **Setup My Sites**.
4. Next to **My Site Cleanup**, make sure **Enable access delegation** is selected.
5. We recommend that you also specify a secondary owner account in the **My Site Cleanup** section. This account is the appointed owner of the OneDrive if the user's manager isn't set in Microsoft Entra ID. Email notifications will also be sent to the secondary owner account when the value is populated.
6. Select **OK**.

## The OneDrive deletion process

The OneDrive retention period for cleanup of OneDrive begins when a user account is deleted from Microsoft Entra ID. No other action causes the cleanup process to occur, including blocking the user from signing in or removing the user's license. For info about removing a user's license, see [Remove licenses from users in Microsoft 365 for business](/en-us/office365/admin/subscriptions-and-billing/remove-licenses-from-users).

Note

Unlicensed OneDrive accounts get automatically archived on their 93rd unlicensed day, even if the account is retained for longer than 93 days due to the retention period. When a user account is deleted from Microsoft Entra ID, the OneDrive account is considered unlicensed. To learn more about the unlicensed process, see [Manage unlicensed OneDrive user accounts](/en-us/SharePoint/unlicensed-onedrive-accounts).

The OneDrive deletion process works as follows:

1. A user is deleted from the Microsoft 365 admin center or is removed through Active Directory synchronization.
2. The account deletion is synchronized to SharePoint.
3. The OneDrive Clean Up Job runs, and the OneDrive is marked for deletion. The deleted user appears in the Microsoft 365 admin center for 30 days. The default retention period for OneDrive is also 30 days, but you can change this in the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219). See [Set the OneDrive retention for deleted users](set-retention) or by using the PowerShell cmdlet `Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod <int32>`. For more information about using this cmdlet, see [Set-SPOTenant](/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps).
4. If a manager is specified for the deleted user, the manager receives an email telling them that they have access to the OneDrive, and that the OneDrive will be deleted at the end of the OneDrive retention period. For info about specifying a user's manager in the Microsoft Entra admin center, see [Add or update a user's profile information](/en-us/azure/active-directory/fundamentals/active-directory-users-profile-azure-portal).

    If a manager isn't specified for the user account, but a secondary owner was entered in the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219), the secondary owner receives an email telling them that they have access to the OneDrive, and that the OneDrive will be deleted at the end of the retention period.
5. Seven days before the OneDrive retention period expires, a second email is sent to the manager or secondary owner as a reminder that the OneDrive will be deleted in seven days.
6. After seven days, the OneDrive for the deleted user is moved to the site collection recycle bin, where it's kept for 93 days. During this time, users will no longer be able to access any shared content in the OneDrive. To restore the OneDrive, you need to use PowerShell. For info, see [Restore a deleted OneDrive](restore-deleted-onedrive).

    Note

    The Recycle Bin isn't indexed and therefore searches don't find content there. This means that an eDiscovery hold can't locate any content in the Recycle Bin in order to hold it.

Microsoft 365 retention settings from [retention policies and retention labels](/en-us/microsoft-365/compliance/retention) always take precedence to the standard OneDrive deletion process, so content included for OneDrive retention could be deleted before 30 days or retained for longer than the OneDrive retention period. Likewise, if a OneDrive is put on hold as part of an eDiscovery case, managers and secondary owners are sent email about the pending OneDrive deletion, but the OneDrive won't be deleted until the hold is removed.
