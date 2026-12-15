---
source: https://learn.microsoft.com/sharepoint/manage-lock-status
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XHc+izrfpSBQf+EELyAn9LomTAA="
last_modified: Fri, 04 Dec 2026 14:33:46 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-lock-status
sha256: 8acc3d569b72d8d4c8d6b1f4326aa59454ace05dd85c01af31e2100af20849e9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Lock and unlock sites - SharePoint in Microsoft 365

By using the permissions of a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [more](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365, you can block access to a site or make a site read-only. Use Microsoft PowerShell to change the lock state of the site.

Note

You can't set the lock state on the root site. If the SharePoint administrator changes the SharePoint domain, OneDrive and SharePoint sites in a locked state (excluding sites connected to Microsoft Teams channels or Microsoft 365 Groups) are updated to the new domain.

## Change the lock state for a site

Follow these steps to change the lock state for a site by using PowerShell.

1. Install the SharePoint Online Management Shell by downloading and running the [SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251) or installing the module from the [PowerShell Gallery](https://www.powershellgallery.com/packages/Microsoft.Online.SharePoint.PowerShell/). If you installed a previous version of the SharePoint Online Management Shell, go to **Add or remove programs** and uninstall SharePoint Online Management Shell.
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. At the PowerShell command prompt, type the following command, and then press Enter.

    ```PowerShell
    Set-SPOSite -Identity "<SiteURL>" -LockState "<State>"
    ```

    Where: `SiteURL` is the URL of the site that you want to lock or unlock and `State` is one of the following values:

    - **Unlock** to unlock the site and make it available to users.
    - **ReadOnly** to prevent users from adding, updating, or deleting content. A message appears on the site stating that the site is under maintenance and is read-only.
    - **NoAccess** to prevent users from accessing the site and its content. If you provided a `NoAccessRedirectUrl` value for your organization, traffic is redirected to the URL you specified. If you didn't set this URL, a 403 error is displayed.

    Note

    If the site was closed and made read-only through a [site closure policy](/en-us/sharepoint/sites/site-policy-overview#sharepoint-site-policy-options), the PowerShell command to unlock the site doesn't work.

    ```PowerShell
    Set-SPOTenant -NoAccessRedirectUrl 'https://www.contoso.com'
    ```

For more info about the `LockState` parameter, see [Set-SPOSite](/en-us/powershell/module/sharepoint-online/set-sposite). For more info about the NoAccessRedirectUrl parameter, see [Set-SPOTenant](/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant).
