---
source: https://learn.microsoft.com/windows/configuration/windows-device-recovery-framework
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lZoUQ/xIMTCP1S11Abt6HQV1Zu8="
last_modified: Sat, 05 Dec 2026 08:59:54 GMT
learn_updated_at: 2026-10-28T17:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/windows-device-recovery-framework
sha256: fd9ff40e2f8f4dabefdd8f853b95aa285304fb35bb16210b7a35b06d2fa48519
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows device recovery framework

Windows recovery capabilities change over time. As new features and improvements become available, this framework reflects the latest guidance and deployment recommendations.

Note

For less technical guidance, please visit [Recovery options in Windows](https://support.microsoft.com/Windows/Experience/Backup-Recovery/recovery-options-in-windows).

## Scenarios and solutions

The following framework summarizes how to choose the right recovery approach for your scenario. The scenarios appear in the order from more to less common, highlighting the newer tools alongside the other alternatives.

Note

Existing solutions remain available and continue to serve specific roles. They include [Get Help troubleshooters](https://support.microsoft.com/support/get-help/windows-troubleshooters), [uninstall updates](https://support.microsoft.com/Windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows), [Reset this PC](https://support.microsoft.com/windows/experience/backup-recovery/reset-your-pc), [System Restore](https://support.microsoft.com/windows/experience/backup-recovery/system-restore), and the command prompt in WinRE. Support staff can use [Remote Help](/en-us/intune/remote-help) to offer live assistance to users on Microsoft Intune-managed devices that can boot. [Quick Assist](/en-us/windows/client-management/client-tools/quick-assist) remains available for everyone who needs remote assistance. To learn more about these tools, please visit their respective documentation.

| Scenario | Solution | Tools |
| --- | --- | --- |
| **Individual device issues after an update** | If the PC can boot, users can reinstall the current version of Windows. If needed, go back to the previous version of Windows. Uninstall the update if the PC cannot boot or issues persist 10 or more days after the update. For known issues in non-security updates, use Known Issue Rollback (KIR) via Group Policy. | [Reinstall the current version of Windows](https://support.microsoft.com/Windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)[Go Back](https://support.microsoft.com/Windows/deployment/install-upgrade/go-back-to-the-previous-version-of-windows)[Uninstall a Windows Update](https://support.microsoft.com/Windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)[Use Group Policy to deploy Known Issue Rollback](/en-us/troubleshoot/windows-client/group-policy/use-group-policy-to-deploy-known-issue-rollback) |
| **A single malfunctioning component** (audio, networking, printing, etc.) | Users run targeted diagnostics and remediation for the affected components. | [Get Help troubleshooters](https://support.microsoft.com/support/get-help/windows-troubleshooters) |
| **Recent, isolated issue or widespread device issue** | IT or users roll back the system to its exact state from a past point in time. Requires a recent restore point. | *New!* [Point-in-time restore for Windows](/en-us/windows/configuration/point-in-time-restore) |
| **Persistent device issues after targeted recovery attempts** (unknown cause) | Users reinstall Windows while removing apps and settings. Optionally, keep user files. | [Reset this PC](https://support.microsoft.com/windows/experience/backup-recovery/reset-your-pc) |
| **Deep OS corruption** (point-in-time restore and Reset this PC don’t work) | IT or user initiates clean OS install that downloads a target Windows image and device drivers and applies it to the device for a fresh start. | *New!* [Cloud rebuild](https://aka.ms/CloudRebuild)[Create a recovery drive](https://support.microsoft.com/Windows/Experience/Backup-Recovery/recovery-drive)[Manufacturer-created recovery media](/en-us/windows-hardware/manufacture/desktop/bare-metal-recovery) |
| **Hardware failure or device unavailability** (lost, stolen, or isolated during a security investigation) | IT provisions a temporary Cloud PC. Settings, documents, and managed apps are restored on new device. Recommended for immediate user productivity. | *New!* [Windows 365 Reserve](/en-us/windows-365/enterprise/introduction-windows-365-reserve) |
| **A mass-scale outage affecting boot** (rare) | When a device repeatedly fails to boot and enters WinRE, it automatically checks for and applies a Microsoft-provided fix from Windows Update. No user action is required. | *New!* [Quick machine recovery](/en-us/windows/configuration/quick-machine-recovery) |

Each recovery scenario has at least one tool that you can use to remediate the device. In practice, start with the least disruptive, fastest option and reach for a heavier tool only when the situation calls for it.

## Tooling considerations for your organization

Device disruptions come in many shapes. A misconfigured policy can render thousands of PCs unbootable overnight. A user accidentally modifying critical system settings can disrupt a single laptop. An aging device can have a random hardware failure and simply stop cooperating. That’s why this tiered recovery framework includes a series of tools designed for a specific class of problem. New and pre-existing tools as well as supporting capabilities, work together to give your IT team a clear path to recovery.

Here’s what you can do to start preparing your organization.

### Microsoft Intune

Use [Microsoft Intune](/en-us/intune/fundamentals/what-is-intune) as a centralized management platform for recovery and resiliency capabilities. Through Intune, you can configure and deploy the policy settings exposed through Windows CSPs, including settings for quick machine recovery, point-in-time restore, cloud rebuild, Windows Autopilot, and Windows settings backup and restore. Enable [quick machine recovery](/en-us/windows/configuration/quick-machine-recovery) on your managed devices via the [Recovery CSP](/en-us/windows/client-management/mdm/recovery-csp). Configure Wi-Fi credentials, scanning intervals, and test the experience using test mode before production deployment.

### Point-in-time restore

Test [point-in-time restore](/en-us/windows/configuration/point-in-time-restore). Explore the settings locally and via the [Recovery CSP](/en-us/windows/client-management/mdm/recovery-csp), perform a test restore, and share your feedback through Feedback Hub.

### Windows settings backup and restore

Enable [Windows settings backup and restore](/en-us/windows/configuration/windows-backup) to streamline device transitions. Use Intune to enable backup and restore policies to preserve user settings: accessibility preferences, personalization, language and regional settings, and the list of installed Microsoft Store apps. When a device is reset, rebuilt, or replaced, these settings are automatically restored during the out-of-box experience (OOBE) or first sign-in for Microsoft Entra hybrid joined devices and Cloud PCs.

### OneDrive for work or school

Configure [OneDrive for work or school](https://www.microsoft.com/microsoft-365/onedrive/onedrive-for-business) for your organization. Cloud file storage helps ensure that user documents, photos, and other files are continuously synced and protected. Whether you roll back a device with point-in-time restore, rebuild it from scratch, or replace it entirely, cloud-synced files remain accessible and unaffected. This is especially important with point-in-time restore, where local files are reverted to the restore point state. To begin, enable [Known Folder Move](/en-us/sharepoint/redirect-known-folders) regardless of which recovery path you use. It syncs the latest file state with its versions down to your device when connected to the cloud.

### Microsoft 365 Backup

Configure [Microsoft 365 Backup](https://aka.ms/m365backup) for point-in-time recovery to protect all OneDrive accounts, mailboxes, and SharePoint sites. That way, you can roll back malicious or accidental data modifications and deletions. The combination of OneDrive with Microsoft 365 Backup provide file protection beyond the device itself and are a recommended resiliency plan.

### Windows Autopilot

Set up [Windows Autopilot](/en-us/autopilot/overview) profiles for zero-touch device provisioning. Autopilot automatically enrolls devices in your management environment, applies policies, and installs apps during OOBE. After a cloud rebuild or on a new replacement device, Autopilot helps get users back to productivity on a fully configured and compliant device without requiring manual IT intervention.
