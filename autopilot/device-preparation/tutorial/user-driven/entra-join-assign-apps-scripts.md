---
source: https://learn.microsoft.com/autopilot/device-preparation/tutorial/user-driven/entra-join-assign-apps-scripts
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "MFScNR7StNyva2oITbW1oZn3c3w="
last_modified: Fri, 04 Dec 2026 21:38:57 GMT
learn_updated_at: 2026-08-27T17:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/device-preparation/tutorial/user-driven/entra-join-assign-apps-scripts
sha256: 81aaa9250cad083ab61d94aef374097567882f698cf15a5ad97de5ae67f94b5f
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot device preparation user-driven Microsoft Entra join - Step 5 of 7 - Assign applications and PowerShell scripts to device group

Windows Autopilot device preparation user-driven Microsoft Entra join steps:

- Step 1: [Set up Windows automatic Intune enrollment](entra-join-automatic-enrollment)
- Step 2: [Allow users to join devices to Microsoft Entra ID](entra-join-allow-users-to-join)
- Step 3: [Create an assigned device group](entra-join-device-group)
- Step 4: [Create a user group](entra-join-user-group)

- **Step 5: Assign applications and PowerShell scripts to device group**

- Step 6: [Create Windows Autopilot device preparation policy](entra-join-autopilot-policy)
- Step 7, option 1: [Add Windows corporate identifier to device](entra-join-corporate-identifier)
- Step 7, option 2: [Associate devices](entra-join-device-association)

For an overview of the Windows Autopilot device preparation user-driven Microsoft Entra join workflow, see [Windows Autopilot device preparation user-driven Microsoft Entra join overview](entra-join-workflow#workflow).

## Assign applications and PowerShell scripts to device group

During the out-of-box experience (OOBE) experience before the end-user is signed in for the first time, Windows Autopilot device preparation allows deployment of up to:

- 25 managed applications
- 10 PowerShell scripts

The applications and PowerShell scripts specified should be the essential applications to install and the essential PowerShell scripts to run before the end-user can start using the device.

Any applications installed or PowerShell scripts that run during a Windows Autopilot device preparation deployment should be configured to install in the **System** context since the applications are installed and the PowerShell scripts ran during OOBE when no user is signed in.

For applications to install and PowerShell scripts to run successfully, they must be assigned to the device group created for Windows Autopilot device preparation in [Step 3: Create an assigned device group](entra-join-device-group).

For applications to install and PowerShell scripts to run successfully during a Windows Autopilot device preparation deployment, complete two steps:

1. They must be assigned to the device group created for Windows Autopilot device preparation in [Step 3: Create an assigned device group](entra-join-device-group). This step is covered in this article.
2. They must be specified as part of the Windows Autopilot device preparation policy. This step is covered in the next step [Step 5: Create Windows Autopilot device preparation policy](entra-join-autopilot-policy).

Note

The following steps assume that the applications or PowerShell scripts that will be deployed during Windows Autopilot device preparation deployment are already added to Intune. For more information on how to add applications and PowerShell scripts to Intune if they aren't already created, see [Add apps to Microsoft Intune](/en-us/intune/app-management/deployment/) and [Use PowerShell scripts on Windows devices in Intune](/en-us/intune/device-management/tools/management-extension-windows).

### Applications

The following types of applications are supported for use with Windows Autopilot device preparation:

- [Line-of-business (LOB)](/en-us/intune/app-management/deployment/add-lob-windows).
- [Win32](/en-us/intune/app-management/deployment/create-win32-package).
- [Microsoft Store](/en-us/intune/app-management/deployment/add-microsoft-store) - only Microsoft Store apps that support WinGet are supported.
- [Microsoft 365](/en-us/intune/app-management/deployment/add-microsoft-365-windows).
- [Enterprise App Catalog](/en-us/intune/app-management/deployment/add-enterprise-catalog-app).

In addition, Windows Autopilot device preparation supports deploying both Win32 and line-of-business (LOB) applications in the same deployment.

To assign the desired applications to the device group created for Windows Autopilot device preparation:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. In the **Home** screen, select **Apps** in the left hand pane.
3. In the **Apps | Overview** screen, under **By platform**, select **Windows**.
4. In the **Windows | Windows apps** screen, scroll through the list of applications and then select the desired application that should be installed during the Windows Autopilot device preparation deployment. Alternatively, use the **Search by name or publisher** box to search for the application, and then select it.
5. Once the application is selected, a new screen opens showing the application. Under **Manage**, select **Properties**.
6. In the **Properties** screen, next to **Assignments**, select **Edit**.
7. In the **Edit application** screen:

    1. Under the **Required** section, select **Add group**. The **Select groups** pane opens.
    2. In the **Select groups** pane:

        1. Scroll through the list of groups. Once the Windows Autopilot device preparation device security group is located, select it. Alternatively, use the **Search** box to locate the Windows Autopilot device preparation device security group and then select it.
        2. Once the Windows Autopilot device preparation device security group is selected, select **Select**.
    3. Verify that the Windows Autopilot device preparation device security group is listed under the **Required** section. Additionally, verify that **Group mode** is set to **Included**. When applicable, also verify that **Install Context** is set to **Device context**.
    4. Once everything is verified, select **Review + save**.
    5. In the **Review + save** screen, select **Save**.
8. Repeat the steps for any additional applications that need to be installed during the Windows Autopilot device preparation deployment.

### PowerShell scripts

To assign the desired PowerShell scripts to the device group created for Windows Autopilot device preparation:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. In the **Home** screen, select **Devices** in the left hand pane.
3. In the **Devices | Overview** screen, expand **Manage devices**, and then select **Scripts and remediations**.
4. In the **Devices | Scripts and remediations** screen:

    1. Select **Platform scripts**.
    2. Scroll through the list of PowerShell scripts and then select the desired PowerShell script that should run during the Windows Autopilot device preparation deployment. Alternatively, use the **Search** box to search for the PowerShell script, and then select it.
5. Once the PowerShell script is selected, a new screen opens showing the PowerShell script. Under **Manage**, select **Properties**.
6. In the **Properties** screen, next to **Assignments**, select **Edit**.
7. In the **Edit PowerShell script** screen:

    1. Under the **Included groups** section, select **Add groups**. The **Select groups to include** pane opens.
    2. In the **Select groups to include** pane:

        1. Scroll through the list of groups. Once the Windows Autopilot device preparation device security group is located, select it. Alternatively, use the **Search** box to locate the Windows Autopilot device preparation device security group and then select it.
        2. Once the Windows Autopilot device preparation device security group is selected, select **Select**.
    3. Verify that the Windows Autopilot device preparation device security group is listed under the **Included groups** section. Make sure that the Windows Autopilot device preparation device security group wasn't accidentally added under the **Excluded groups** section.
    4. Once everything is verified, select **Review + save**.
    5. In the **Review + save** screen, select **Save**.

## Next step: Create Windows Autopilot device preparation policy
