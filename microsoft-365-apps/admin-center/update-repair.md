---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/update-repair
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "12mA2RgGNE9B0LcoZl+CfHTVbZw="
last_modified: Mon, 14 Dec 2026 23:13:06 GMT
learn_updated_at: 2026-12-14T18:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/update-repair
sha256: 2a0522eae9fcd7298049fc6f24d554b6c86e836a51a2712705264d84f88212f9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Update Repair to identify and remediate Microsoft 365 Apps update issues - Microsoft 365 Apps

Update Repair in the Microsoft 365 Apps admin center helps you find Windows devices with Microsoft 365 Apps that are out of date or reporting update problems. Review each device's status and use the **Repair** action for eligible devices, or follow the recommended manual steps for devices that need attention.

Note

Update Repair is currently available as a preview. Some devices may require manual remediation and cannot be repaired from the admin center.

## How Update Repair works

Update Repair uses device data reported to Inventory, including the installed Microsoft 365 Apps version and build, the target version policy, and Click-to-Run error information. It compares the installed version with the latest version available for the device's configured update channel and assigns a status.

The report shows devices in the **Needs repair** and **Needs attention** states. Devices that are **Up to date** or **Outdated** aren't shown because they don't currently require remediation.

| Status | What it means |
| --- | --- |
| **Up to date** | The device is on the latest available version for its update channel. |
| **Outdated** | The device is one or two versions behind and has no reported error. |
| **Needs repair** | The device is at least one version behind and has an error that doesn't require separate remediation, or it's at least three versions behind and has no reported error. |
| **Needs attention** | The device has an error that requires separate remediation, or it otherwise qualifies for repair but is running a Microsoft 365 Apps build earlier than `16.0.20326.20000`. These devices aren't eligible for the **Repair** action. |

Note

Update Repair doesn't consider error codes `50006` (apps in use), `50002` (update trigger disabled), or `30156` (user postponed the update) when determining whether a device needs repair. Devices reporting only these errors that are one or two versions behind (N-1 or N-2) remain **Outdated** and don't appear in the report. Devices three or more versions behind are still evaluated using the normal version-gap and administrator-configured target-version rules.

Note

Version 2608 is the final feature update for Microsoft 365 Apps on Windows 10. Devices remain on Version 2608 and receive security updates through October 10, 2028. For details, see [Windows 10 end of support and Microsoft 365 Apps](../end-of-support/windows-10-support).

## Prerequisites

- The device runs Windows and has Microsoft 365 Apps installed.
- The device appears in Inventory and reports current data.
- To be eligible for the **Repair** action, the device must run Microsoft 365 Apps build `16.0.20326.20000` or later.

If eligible devices need repair or attention, a notification banner appears on the Home and Inventory pages. Select **Review devices** in the banner to open Update Repair and see device details and recommended actions.

## Review devices that need attention

Devices in the **Needs attention** state can't be repaired by the **Repair** action. Select a device name to open its details pane and review the installed version and build, update status, and reported error information. Remediate the underlying issue before retrying the update.

If the device is running a build earlier than `16.0.20326.20000`, use Click-to-Run Online Repair to update the installation and restore it to a supported state:

1. Open **Installed apps** (or **Add or remove programs**) in Windows.
2. Locate Microsoft 365 Apps and select **Modify** or **Change**.
3. Select **Online Repair**, then **Repair**, and follow the prompts.

### Click-to-Run errors that require manual remediation

Devices that are three or more versions behind and report one of the following errors appear as **Needs attention**. Review the error category, resolve the issue, and then try the update again.

| Error category | Error codes | Recommended action |
| --- | --- | --- |
| Disk space | `112`, `30192`, `30179` | Free up disk space. |
| Permissions | `5`, `181` | Ensure the device has the permissions required to modify files and registry settings. |
| File or package issues | `151`, `183`, `30195`, `30182` | Repair the Office installation or clean up local files. |
| Metadata or file integrity | `30058`, `30045` | Retry the update or repair the Office installation. |
| Configuration issues | `148`, `153`, `158` | Review and correct deployment or configuration settings. |
| System preconditions | `146`, `147`, `149` | Close apps, restart the device if needed, or run the update with the required permissions. |
| Persistent network issues | `150`, `159`, `172` | Check network connectivity, proxy settings, and firewall rules. |

## Repair eligible devices

Use the **Repair** action for devices in the **Needs repair** state:

1. In the Update Repair table, select one or more devices.
2. Select **Repair** and confirm the action.
3. Allow time for each device to check in with Inventory and receive the action.

The action triggers Click-to-Run Online Repair. It closes any open Microsoft 365 Apps, then reinstalls Microsoft 365 Apps by downloading the latest available build for the device's configured update channel from the Microsoft Content Delivery Network (CDN).

Warning

Repair interrupts users and closes open Microsoft 365 Apps. Notify affected users before you start. Ask them to save their work and close their Office apps, and leave their devices powered on, signed in, and connected so the action can be received.

The action doesn't start immediately. During preview, devices check in with Inventory every 12 hours when they aren't managed by Cloud Update, or every 2 hours when they are managed by Cloud Update. A device receives the action at its next check-in.

## Frequently asked questions

### Why doesn't a device appear in Update Repair?

Only Windows devices with Microsoft 365 Apps that appear in Inventory, report current data, and are classified as **Needs repair** or **Needs attention** appear in the report. **Up to date** and **Outdated** devices aren't shown.

### Why didn't the repair start right away?

The device receives the action at its next Inventory check-in. During preview, check-ins occur every 12 hours for devices not managed by Cloud Update and every 2 hours for devices managed by Cloud Update. Keep the device powered on, signed in, and connected.

### How long does a repaired device remain in the report?

A successfully repaired device can remain in the table for up to 28 days before it's removed.
