---
source: https://learn.microsoft.com/sharepoint/allow-syncing-only-on-specific-domains
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "FITOifMDtQ2Zw2InDQvW2J5zwK4="
last_modified: Fri, 04 Dec 2026 19:27:02 GMT
learn_updated_at: 2025-12-22T21:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/allow-syncing-only-on-specific-domains
sha256: 7a552f5b7d5944ed6e1b2efc76dada339cddc65a43a9400e1058adfd359812aa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Allow syncing only on computers joined to specific domains - SharePoint in Microsoft 365

To ensure users sync OneDrive files only on managed computers, you can configure OneDrive to sync only on PCs joined to specific domains.

## How do I allow syncing only on PCs joined to specific domains?

Note

These settings apply to SharePoint sites and OneDrive. In a multi-geo environment, this setting can be configured separately for each geo location to apply to users with that preferred data location.

1. Go to [Settings in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185072){:target="\_blank"}, and sign in with an account that has [admin permissions](/en-us/sharepoint/sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Sharing page.
2. Select **Sync**.

    ![Sync settings in the SharePoint admin center](sharepointonline/media/sp-sync-settings.png)
3. Select the **Allow syncing only on computers joined to specific domains** check box.
4. Enter the [GUID of each domain](/en-us/powershell/module/activedirectory/get-addomain) for the member computers that you want to be able to sync.

    Note

    Make sure to add the domain GUID of the computer domain membership. If users are in a separate domain, the only requirement is adding the domain GUID the computer account is joined to.

    Important

    This setting is only applicable to Active Directory domains. It doesn't apply to Microsoft Entra domains. If you have devices that are only Microsoft Entra joined, consider using a [Conditional Access Policy](/en-us/azure/active-directory/conditional-access/overview) instead. For details, see [Enable conditional access support in the OneDrive sync app](enable-conditional-access).
5. Select **Save**.

For info about setting this sync app restriction by using PowerShell, see [Set-SPOTenantSyncClientRestriction](/en-us/powershell/module/sharepoint-online/set-spotenantsyncclientrestriction).

For information about blocking or limiting access to SharePoint and OneDrive content from unmanaged devices, see [SharePoint and OneDrive unmanaged device access controls for administrators](control-access-from-unmanaged-devices).
