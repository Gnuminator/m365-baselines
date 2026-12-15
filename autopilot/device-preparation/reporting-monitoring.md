---
source: https://learn.microsoft.com/autopilot/device-preparation/reporting-monitoring
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "kyS3CizEyuMIp2hH7rP1iCtAwzI="
last_modified: Wed, 09 Dec 2026 01:38:44 GMT
learn_updated_at: 2026-05-12T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/device-preparation/reporting-monitoring
sha256: 2154097063f69e84f8ec7fe4aab45b1eddf1e18b06f17a6be126da691c153fec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot device preparation reporting and monitoring

This feature provides built-in reporting and monitoring with near real-time status of deployments, including applications and PowerShell script details, and deployment time. It provides improved troubleshooting.

## Accessing reports and near real-time monitoring

To access Windows Autopilot device preparation reports and monitor deployments in near real-time:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. In the **Home** screen, select **Devices** in the left hand pane.
3. In the **Devices | Overview** screen, select **Monitor**.
4. In the **Devices | Monitor** screen, in the list of reports under **Report name**, select **Windows Autopilot device preparation deployments**.
5. The **Device enrollment - Autopilot deployments** screen opens. In the **Device enrollment - Autopilot deployments** screen, deployments of individual devices is shown. Each device has the following information:

    - **Device name** - The name given to the device during the deployment. Selecting this item goes to the deployment details for the device.
    - **Enrollment date** - The date and time that the device enrolled.
    - **Deployment status** - Displays the current status of the deployment on the device. During deployment, the status shows **In progress**. Once deployment is complete, it shows the final outcome of the deployment as either **Success** or **Failed**.
    - **Phase** - Shows the last reported phase that the deployment is at. Options include:
        - **Policy installation** - Represents the initial setup and line-of-business apps installation.
        - **Script installation** - Tracks scripts.
        - **App installation** - Tracks Win32 and Microsoft Store apps.
    - **Serial number** - The hardware serial number of the device.
    - **Deployment time** - The amount of time that the deployment took during the out-of-box experience (OOBE) to complete. If the deployment isn't complete, it shows **In progress**.
    - **UPN** - The user that signed in to the device during OOBE and that the Windows Autopilot device preparation policy was assigned to.
6. Select an individual device under **Device name**. The **Device deployment details** pane opens. The **Device deployment details** pane contains three sections:

    1. **Device** - Contains information regarding the device, including:

        - **Device name** - The name given to the device during the deployment. Selecting this item goes to the device details in Intune.
        - **Deployment status** - Displays the current status of the deployment on the device. During deployment, the status shows **In progress**. Once deployment is complete, it shows the final outcome of the deployment as either **Success** or **Failed**.
        - **Status details** - Provides more information about the deployment status, including whether the Desktop onboarding page was displayed in Company Portal.
        - **Device ID** - The device ID of the device in Intune.
        - **Microsoft Entra device ID** - The device ID of the device in Microsoft Entra ID.
        - **Serial number** - The hardware serial number of the device.
        - **Deployment policy** - The Windows Autopilot device preparation policy the device received.
        - **Policy Version** - The version of the Windows Autopilot device preparation policy the device received. The version number increments by one each time a change is made and saved to the Windows Autopilot device preparation policy.
        - **OS version** - The version of Windows installed on the device during the deployment.
    2. **Apps** - Reflects the last reported status for the applications being installed during the Windows Autopilot device preparation including the list of applications being installed. Statuses include:

        - **Installed** - Application was successfully installed.
        - **In progress** - Application is currently being installed.
        - **Skipped** - Usually indicates that the application was selected in the Windows Autopilot device preparation policy, but wasn't assigned to the device group specified in the Windows Autopilot device preparation policy. It can also mean that the application isn't applicable to the device.
        - **Failed** - The application failed to install. Check logs for further details.
    3. **Scripts** - Contains information regarding the PowerShell scripts being run during the Windows Autopilot device preparation including the list of scripts being run. Statuses include:

        - **Installed** - The PowerShell script successfully ran.
        - **In progress** - The PowerShell script is currently running.
        - **Skipped** - Usually indicates that the PowerShell script was selected in the Windows Autopilot device preparation policy, but wasn't assigned to the device group specified in the Windows Autopilot device preparation policy.
        - **Failed** - The PowerShell script failed to run. Check logs for further details.

Important

Windows 365 devices that are reprovisioned after a failed deployment will not be deleted from Intune and will remain in the Autopilot device preparation report to allow for you to download the diagnostic logs when an error occurs. To clean up the stale records, use [Intune cleanup rules](/en-us/intune/governance/configure-cleanup-rules) or delete manually.

Important

Deployment logs are automatically cleaned up every 28 days to prevent outdated or redundant records from accumulating in your reports. Automatic cleanup applies only to deployment records created after the auto-cleanup feature was introduced.

If you enabled Windows Autopilot device preparation for Windows 365 before automatic cleanup was available, manually remove any older deployment records that remain in your reports. This one-time manual cleanup ensures your reports reflect only current deployments.
