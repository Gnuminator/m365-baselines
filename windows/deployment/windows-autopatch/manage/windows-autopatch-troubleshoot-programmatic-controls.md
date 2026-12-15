---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-troubleshoot-programmatic-controls
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "L50PYPMuS7Aj41QnNK1Iw1ILdZA="
last_modified: Sat, 05 Dec 2026 09:00:37 GMT
learn_updated_at: 2026-11-17T15:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-troubleshoot-programmatic-controls
sha256: 57b929421551cc774ceab5705a5cd92f9e62401550a4da47f0bc408ef4b82ceb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot programmatic controls - Windows Autopatch

This troubleshooting guide addresses the most common issues that IT administrators face when using Windows Autopatch API. For a general troubleshooting guide for Windows Update, see [Windows Update troubleshooting](/en-us/troubleshoot/windows-client/deployment/windows-update-issues-troubleshooting?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json).

## The device isn't receiving an update that I deployed

- Check that the device doesn't have updates of the relevant category paused. See [Pause feature updates](/en-us/windows/deployment/update/waas-configure-wufb) and [Pause quality updates](/en-us/windows/deployment/update/waas-configure-wufb).
- **Feature updates only**: The device might have a safeguard hold applied for the given feature update version. For more about safeguard holds, see [Safeguard holds](/en-us/windows/deployment/update/safeguard-holds) and [Opt out of safeguard holds](/en-us/windows/deployment/update/safeguard-opt-out).
- Check that the deployment to which the device is assigned has the state *offering*. Deployments that have the states *paused* or *scheduled* don't deploy content to devices.
- Check that the device was scanned for updates and is scanning the Windows Update service. To learn more about scanning for updates, see [Scanning updates](/en-us/windows/deployment/update/how-windows-update-works#scanning-updates).
- **Feature updates only**: Check that the device is successfully enrolled in feature update management. A device that's successfully enrolled will be represented by a Microsoft Entra device resource with an update management enrollment for feature updates and have no Microsoft Entra device registration errors.
- **Expedited quality updates only**: Check that the device has the Update Health Tools installed (available for Windows 10 version 1809 or later in the update described in [KB 4023057 - Update for Windows 10 Update Service components](https://support.microsoft.com/topic/kb4023057-update-for-windows-10-update-service-components-fccad0ca-dc10-2e46-9ed1-7e392450fb3a), or a more recent quality update). The Update Health Tools are required for a device to receive an expedited quality update. On a device, the program can be located at **C:\Program Files\Microsoft Update Health Tools**. You can verify its presence by reviewing **Add or Remove Programs** or using the following PowerShell script: `Get-WmiObject -Class Win32_Product | Where-Object {$_.Name -match "Microsoft Update Health Tools"}`.

## The device is receiving an update that I didn't deploy

- Check that the device is scanning the Windows Update service and not a different endpoint. If the device is scanning for updates from a WSUS endpoint, for example, it might receive different updates. To learn more about scanning for updates, see [Scanning updates](/en-us/windows/deployment/update/how-windows-update-works#scanning-updates).
- **Feature updates only**: Check that the device is successfully enrolled in feature update management. A device that isn't successfully enrolled might receive different updates according to its feature update deferral period, for example. A device that's successfully enrolled will be represented by a Microsoft Entra device resource with an update management enrollment for feature updates and have no Microsoft Entra device registration errors.

### The device installed a newer update than the expedited update I deployed

There are some scenarios when a deployment to expedite an update results in the installation of a more recent update than specified in policy. This result occurs when the newer update includes and surpasses the specified update, and that newer update is available before a device checks in to install the update that's specified in the expedited update policy.

Installing the most recent quality update reduces disruptions to the device and user while applying the benefits of the intended update. This avoids having to install multiple updates, which each might require separate reboots.

A more recent update is deployed when the following conditions are met:

- The device isn't targeted with a deferral policy that blocks installation of a more recent update. In this case, the most recently available update that isn't deferred is the update that might install.
- During the process to expedite an update, the device runs a new scan that detects the newer update. This can occur due to the timing of:

    - When the device restarts to complete installation
    - When the device runs its daily scan
    - When a new update becomes available

    When a scan identifies a newer update, Windows Update attempts to stop installation of the original update and cancel the restart and then starts the download and installation of the more recent update.

While expedite update deployments override an update deferral for the update version that's specified, they don't override deferrals that are in place for any other update version.

## Log location for the Update Health Tools

The Update Health Tools are used when you deploy expedited updates. In some cases, you may wish to review the logs for the Update Health Tools.

**Log location**: `%ProgramFiles%\Microsoft Update Health Tools\Logs`

- The logs are in `.etl` format.
    - Microsoft offers [PerfView as a download on GitHub](https://github.com/Microsoft/perfview/blob/main/documentation/Downloading.md), which displays `.etl` files.

For more information, see [Troubleshooting expedited updates](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/get-the-most-out-of-expedited-windows-quality-updates/ba-p/3659741).

## Policy considerations for drivers

It's possible for the service to receive content approval but the content doesn't get installed on the device because of a Group Policy, CSP, or registry setting on the device. In some cases, organizations specifically configure these policies to fit their current or future needs. For instance, organizations might want to review applicable driver content but not allow installation. Configuring this sort of behavior can be useful, especially when transitioning management of driver updates due to changing organizational needs. The following list describes driver-related update policies that can affect deployments:

### Policies that exclude drivers from Windows Update for a device

The following policies exclude drivers from Windows Update for a device:

- **Locations of policies that exclude drivers**:
    - **Group Policy**: `\Windows Components\Windows Update\Do not include drivers with Windows Updates` set to `enabled`
    - **CSP**: [ExcludeWUDriversInQualityUpdate](/en-us/windows/client-management/mdm/policy-csp-update#excludewudriversinqualityupdate) set to `1`
    - **Registry**: `HKLM\SOFTWARE\Policies\Microsoft\Windows\WindowsUpdate\ExcludeWUDriversFromQualityUpdates` set to `1`
    - **Intune**: [**Windows Drivers** update setting](/en-us/mem/intune/protect/windows-update-settings#update-settings) for the update ring set to `Block`

**Behavior**: Devices with driver exclusion policies that are enrolled for **drivers** and added to an audience:

- Display the applicable driver content
- Don't install drivers that are approved
    - If drivers are deployed to a device that's blocking them, Windows Autopatch displays the driver is being offered and reporting displays the install is pending.

### Policies that define the source for driver updates

The following policies define the source for driver updates as either Windows Update or Windows Server Update Service (WSUS):

- **Locations of policies that define an update source**:
    - **Group Policy**: `\Windows Components\Windows Update\Manage updates offered from Windows Server Update Service\Specify source service for specific classes of Windows Updates` set to `enabled` with the `Driver Updates` option set to `Windows Update`
    - **CSP**: [SetPolicyDrivenUpdateSourceForDriverUpdates](/en-us/windows/client-management/mdm/policy-csp-update#setpolicydrivenupdatesourcefordriverupdates) set to `0` for Windows Update as the source
    - **Registry**: `HKLM\SOFTWARE\Policies\Microsoft\Windows\WindowsUpdate\SetPolicyDrivenUpdateSourceForDriverUpdates` set to `0`. Under `\AU`, `UseUpdateClassPolicySource` also needs to be set to `1`
    - **Intune**: Not applicable. Intune deploys updates by using Windows Update client policies. [Co-managed clients from Configuration Manager](/en-us/mem/configmgr/comanage/overview?toc=/mem/configmgr/cloud-attach/toc.json&amp;bc=/mem/configmgr/cloud-attach/breadcrumb/toc.json) with the workload for Windows Update policies set to Intune also use Windows Update client policies.

**Behavior**: Devices with these update source policies that are enrolled for **drivers** and added to an audience:

- Display the applicable driver content
- Install drivers that are approved

Note

When the scan source for drivers is set to WSUS, Windows Autopatch doesn't get inventory events from devices. This condition means that Windows Autopatch can't report the applicability of a driver for the device.
