---
source: https://learn.microsoft.com/sharepoint/set-default-storage-space
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VZODTXWpxgKKjfyXrBXpsMNsvDo="
last_modified: Fri, 04 Dec 2026 05:44:27 GMT
learn_updated_at: 2026-03-10T22:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/set-default-storage-space
sha256: 3128b4b5a32a27bf05e0e616a664aeff77ae4d814ba8e07835413608dddac091
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set the default storage space for OneDrive users - SharePoint in Microsoft 365

For most subscription plans, the default storage space for each user's OneDrive is 1 TB. Depending on your plan and the number of licensed users, you can increase this storage up to 5 TB. For info, see the [OneDrive service description](/en-us/office365/servicedescriptions/onedrive-for-business-service-description). If you change a user's license, the available storage space is updated automatically within 24 hours after they access OneDrive.

Note

For help with finding out which subscription you have, see [What Microsoft 365 Apps for business subscription do I have?](/en-us/office365/admin/admin-overview/what-subscription-do-i-have).

## Set the default OneDrive storage space in the SharePoint admin center

This storage space setting applies to all new and existing users who are licensed for a qualifying plan and for whom you haven't set specific storage limits. (To check if a user has a specific storage limit, see the next section.) To change the storage space for specific users, see [Change a specific user's OneDrive storage space](change-user-storage).

Warning

If you decrease the storage limit and a user is over the new limit, their OneDrive will become read-only.

1. Go to [**Settings** in the new SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185072), and sign in with an account that has [admin permissions](/en-us/sharepoint/sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Settings page.
2. Select the OneDrive **Storage limit** setting.

    ![Default storage limit in the SharePoint admin center](sharepointonline/media/storage-limit.png)
3. In the **Default storage limit** box, enter the default storage amount (in GB), and then select **Save**.

    Note

    The minimum storage is 1 GB.

## Check if a user has the default storage limit or a specific limit

1. Sign in to https://admin.microsoft.com as an IT administrator. (If you see a message that you don't have permission to access the page, you don't have Microsoft 365 admin permissions in your organization.)

    Note

    If you have Office 365 operated by 21Vianet (China), sign in at https://login.partner.microsoftonline.cn/. Then select the Admin tile to open the admin center.
2. In the left pane, select **Users**, and then select **Active users**.
3. Select the user.
4. Select the **OneDrive** tab.
5. Next to "Storage used," look at the max value (for example, 3 GB **of 1024 GB**).

## Set the default OneDrive storage space using PowerShell

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to **Installed apps** and uninstall "SharePoint Online Management Shell."
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. Run the following command:

    ```PowerShell
    Set-SPOTenant -OneDriveStorageQuota <quota>
    ```

    Where *&lt;quota&gt;* is the value in megabytes for the storage space. For example, 1048576 for 1 TB or 5242880 for 5 TB. You can specify any value that you want, however, if you specify a value greater than that allowed by a given user's license, that user's storage space is rounded down to the maximum value allowed by their license.

    To reset an existing user's OneDrive to the new default storage space, run the following command:

    ```PowerShell
    Set-SPOSite -Identity <user's OneDrive URL> -StorageQuotaReset
    ```

    Note

    When you set site storage limits in PowerShell, you enter them in MB. The values are converted and rounded down to the nearest integer to appear in the admin centers in GB, so a value of 5000 MB becomes 4 GB. If you set a value of less than 1024 MB using PowerShell, it's rounded up to 1 GB.
