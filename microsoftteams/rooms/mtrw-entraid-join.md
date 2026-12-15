---
source: https://learn.microsoft.com/microsoftteams/rooms/mtrw-entraid-join
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zu2E2vl3qBcJYVAl+6TLCPYy7qQ="
last_modified: Fri, 04 Dec 2026 08:59:32 GMT
learn_updated_at: 2026-08-13T03:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/mtrw-entraid-join
sha256: ebbcae888939e23c5af41a174aa5a8ff95e1afdf8fb6a9fb38112bb3054a1b75
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Entra ID Join for Teams Rooms on Windows - Teams

Teams Rooms on Windows devices run the underlying Windows operating system that can be connected to [Microsoft Entra ID](/en-us/entra/identity/devices/concept-directory-join) to allow Entra ID accounts to sign into Windows. Entra ID joining a Teams Rooms on Windows device enables storage of platform credentials and granular control over access to the Teams Rooms device administrative settings.

Note

A Teams Rooms on Windows device must be Entra ID joined for devices/accounts to transition to [password-less resource accounts](/en-us/MicrosoftTeams/rooms/passwordlessentraresourceaccounts).

The recommended way to connect Teams Rooms on Windows devices to Entra ID is to do so automatically using [Autopilot and Autologin](/en-us/microsoftteams/rooms/autopilot-autologin). If Autopilot and Autologin aren't used to deploy the device, Entra ID join can be completed manually. Manual Entra ID join can be completed in three ways:

1. The Teams Resource Account credentials (covered in this article).
2. A device enrollment account ([Learn More](/en-us/intune/device-enrollment/setup-enrollment-manager)).
3. A Windows Configuration Designer package ([Learn More](/en-us/intune/device-enrollment/windows/create-bulk-package)).

## Allow Resource Accounts to join devices to Microsoft Entra ID

1. Sign in to the [Azure portal](https://portal.azure.com/).
2. Select **Microsoft Entra ID**.
3. In the **Overview** screen, under **Manage** in the left pane, select **Devices**.
4. In the **Devices | Overview** screen, under **Manage** in the left pane, select **Device Settings**.
5. In the **Devices | Devices** **settings** screen, under **Users may join devices to Microsoft Entra**, select **All** or **Selected**.

    1. If **All** is selected, resource accounts can join devices to Entra ID.
    2. If **Selected** is selected, only specific accounts can be used to complete the Entra ID join.

        1. Select the link under **Selected**.
        2. Review the groups or users selected to confirm if resource accounts are included in that scope. If not, add the relevant resource accounts or resource account group created in prior steps.
        3. Select **OK**.
6. In the **Devices | Overview** screen, select **Save**.

## Join a Teams Room on Windows device to Entra ID

1. From the Teams Rooms console, switch to [admin mode](/en-us/microsoftteams/rooms/rooms-operations#switching-to-admin-mode) by selecting **More (...)** and then select **Settings**.
2. Enter the administrative credentials.
3. Select **Windows Settings**.
4. Log in to the desktop with administrative credentials.
5. At the Windows desktop, select the **start button**.
6. Select **Settings**.
7. Select **Accounts**.
8. Select **Access work or school**.
9. Select **Connect**.
10. Select **Join this device to Microsoft Entra ID**.
11. Sign in with the resource account credentials.
12. Confirm the organization displayed is correct and select **Join**.
13. Restart the device to return to the Teams Rooms application.

Note

A device enrollment manager (DEM) account can also be used following the same instructions above using the DEM account instead of the resource account in step 11.
