---
source: https://learn.microsoft.com/autopilot/tutorial/self-deploying/self-deploying-automatic-enrollment
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "4TAlb1y1Ahlhz1wp2g2pAjGkAVE="
last_modified: Fri, 04 Dec 2026 21:39:05 GMT
learn_updated_at: 2026-02-05T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/tutorial/self-deploying/self-deploying-automatic-enrollment
sha256: 6a9421851b0d9892210664aec6c2dc8788cb04dc3385fd2765e3812bc1fa9e57
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot self-deploying mode - Step 1 of 5 - Set up Windows automatic Intune enrollment

Windows self-deploying mode steps:

- **Step 1: Set up Windows automatic Intune enrollment**

- Step 2: [Register devices as Windows Autopilot devices](self-deploying-register-device)
- Step 3: [Create a device group](self-deploying-device-group)
- Step 4: [Configure and assign Windows Autopilot Enrollment Status Page (ESP)](self-deploying-esp)
- Step 5: [Create and assign Windows Autopilot profile](self-deploying-autopilot-profile)
- Step 6: [Deploy the device](self-deploying-deploy-device)

For an overview of the Windows Autopilot self-deploying mode workflow, see [Windows Autopilot self-deploying overview](self-deploying-workflow#workflow).

Note

If automatic Intune enrollment is already set up, skip this step and move on to [Step 2: Register devices as Windows Autopilot devices](self-deploying-register-device).

## Set up Windows automatic Intune enrollment

In order for Windows Autopilot to work, devices need to be able to enroll in Intune automatically. Enrolling devices in Intune automatically can be configured in the [Azure portal](https://portal.azure.com):

1. Sign in to the [Azure portal](https://portal.azure.com/).
2. Select **Microsoft Entra ID**.
3. In the **Overview** screen, under **Manage** in the left hand pane, select **Mobility (MDM and WIP)**.
4. In the **Mobility (MDM and WIP)** screen, under **Name** select **Microsoft Intune**.
5. In the **Microsoft Intune** page that opens, under **MDM user scope**, select either **All** or **Some**:

    - If **All** is selected, all users can automatically enroll their devices in Intune.
    - If **Some** is selected, only users in the groups specified in the link under **Groups** can automatically enroll their devices in Intune. To add groups:

        1. Select the link under **Groups**.
        2. In the **Select groups** window that opens, select the desired groups to add. Make sure that the groups selected are Microsoft Entra user groups that contain the desired users.
        3. Once all of the desired groups are selected, select **Select** to close the **Select groups** window.
6. In the **Microsoft Intune** screen, if any changes were made, select **Save**.

## Next step: Allow users to join devices to Microsoft Entra ID
