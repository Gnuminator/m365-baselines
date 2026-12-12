---
source: https://learn.microsoft.com/autopilot/tutorial/user-driven/azure-ad-join-allow-users-to-join
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "rTgG6vQk3Soie1OGW/heZlIhQOk="
last_modified: Fri, 04 Dec 2026 21:39:06 GMT
learn_updated_at: 2026-02-05T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/tutorial/user-driven/azure-ad-join-allow-users-to-join
sha256: 4e3856155acf6ce612d55fe248401ff186151e71fa9b0a0c47c3fec3c7ca9098
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot user-driven Microsoft Entra join - Step 2 of 8 - Allow users to join devices to Microsoft Entra ID

Windows Autopilot user-driven Microsoft Entra join steps:

- Step 1: [Set up Windows automatic Intune enrollment](azure-ad-join-automatic-enrollment)

- **Step 2: Allow users to join devices to Microsoft Entra ID**

- Step 3: [Register devices as Windows Autopilot devices](azure-ad-join-register-device)
- Step 4: [Create a device group](azure-ad-join-device-group)
- Step 5: [Configure and assign Windows Autopilot Enrollment Status Page (ESP)](azure-ad-join-esp)
- Step 6: [Create and assign Windows Autopilot profile](azure-ad-join-autopilot-profile)
- Step 7: [Assign Windows Autopilot device to a user (optional)](azure-ad-join-assign-device-to-user)
- Step 8: [Deploy the device](azure-ad-join-deploy-device)

For an overview of the Windows Autopilot user-driven Microsoft Entra join workflow, see [Windows Autopilot user-driven Microsoft Entra join overview](azure-ad-join-workflow#workflow).

Note

If users are already allowed to join devices to Microsoft Entra ID, skip this step and move on to [Step 3: Register devices as Windows Autopilot devices](azure-ad-join-register-device).

## Allow users to join devices to Microsoft Entra ID

In order for Windows Autopilot to work, users need to be allowed to join devices to Microsoft Entra ID. Allowing users to join devices to Microsoft Entra ID can be configured in the [Azure portal](https://portal.azure.com):

1. Sign in to the [Azure portal](https://portal.azure.com/).
2. Select **Microsoft Entra ID**.
3. In the **Overview** screen, under **Manage** in the left hand pane, select **Devices**.
4. In the **Devices | Overview** screen, under **Manage** in the left hand pane, select **Device Settings**.
5. In the **Devices | Device settings** screen that opens, under **Users may join devices to Microsoft Entra**, select either **All** or **Selected**:

    - If **All** is selected, all users can join their devices to Microsoft Entra ID.
    - If **Some** is selected, only users specified under **Selected** can join their devices to Microsoft Entra ID. To add users:

        1. Select the link under **Selected**.
        2. In the **Members allowed to join devices** page that opens:

            1. Select **Add**.
            2. In the **Add members** window that opens:

                1. Select the desired users and/or groups to add.
                2. Once all of the desired users and groups are selected, select **Select** to close the **Add members** window.
            3. Select **OK**.

            Note

            Any selected groups must be a Microsoft Entra group that contains user objects.
6. In the **Devices | Overview** screen, if any changes were made, select **Save**.

Note

This step of allowing users to join devices to Microsoft Entra ID is only needed for the Windows Autopilot scenarios involving Microsoft Entra join. This setting doesn't apply to Windows Autopilot scenarios involving Microsoft Entra hybrid join.

## Next step: Register devices as Windows Autopilot devices
