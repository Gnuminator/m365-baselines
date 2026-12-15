---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-change-addsacct-pass
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "WoDXgez1ZgrDDsCW0s65T4WuOKI="
last_modified: Tue, 08 Dec 2026 13:55:42 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-change-addsacct-pass
sha256: 902ed02e8c5cc1e038214c0f9404a1511252fe360a65f11b094471d3b59b18e7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect Sync:  Changing the AD DS account password - Microsoft Entra ID

The AD DS connector account refers to the user account used by Microsoft Entra Connect to communicate with on-premises Active Directory. If you change the password of the AD DS connector account in AD, you must update Microsoft Entra Connect Synchronization Service with the new password. Otherwise, the Synchronization can no longer synchronize correctly with the on-premises Active Directory and you'll encounter the following errors:

- In the Synchronization Service Manager, any import or export operation with on-premises AD fails with **no-start-credentials** error.
- Under Windows Event Viewer, the application event log contains an error with **Event ID 6000** and message **'The management agent "contoso.com" failed to run because the credentials were invalid'**.

## How to update the Synchronization Service with new password for AD DS connector account

To update the Synchronization Service with the new password:

1. Start the Synchronization Service Manager (START → Synchronization Service). ![Sync Service Manager](media/how-to-connect-sync-change-addsacct-pass/startmenu.png)
2. Go to the **Connectors** tab.
3. Select the **AD Connector** that corresponds to the AD DS connector account for which its password was changed.
4. Under **Actions**, select **Properties**.
5. In the pop-up dialog, select **Connect to Active Directory Forest**:
6. Enter the new password of the AD DS connector account in the **Password** textbox.
7. Click **OK** to save the new password and close the pop-up dialog.
8. Restart the **Microsoft Entra ID Sync** service under Windows Service Control Manager. This is to ensure that any reference to the old password is removed from the memory cache.
