---
source: https://learn.microsoft.com/windows/client-management/copilot-update-policy-control-macos
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WdOFx8cxqWKw4myBL2Y7Aax4mMY="
last_modified: Fri, 04 Dec 2026 16:12:23 GMT
learn_updated_at: 2026-08-27T23:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/copilot-update-policy-control-macos
sha256: fc0903de6f7810c3d8640ee8fdca770f4c7c9f9444f356b6828e8bb6cf0d71bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Copilot update policies for macOS

The latest version of Microsoft Copilot includes the following policies that you can use to control how and when Microsoft Copilot is updated.

For information about Update policies available in Microsoft Copilot for Windows, see [Microsoft Copilot Update policy reference](copilot-update-policy-control).

For an example of how to use a plist to deploy the policies in this document, see [Update configuration example](/en-us/deployedge/edge-learnmore-edgeupdater-for-macos#update-configuration-example).

Note

This article applies to Microsoft Copilot version 152 or later.

The following tables list all of the update-related group policies available in this release of Microsoft Copilot. Use the links in the table to get more information about specific policies.

## Application

| Policy name | Caption |
| --- | --- |
| Update | Update policy override (per channel) |
| TargetChannel | Target channel override |

## Additional policies

| Policy name | Caption |
| --- | --- |
| [AutoUpdateCheckPeriodMinutes](/en-us/deployedge/microsoft-edge-edgeupdater-policies-mac#autoupdatecheckperiodminutes) | Auto-update check period override |
| [UpdatesSuppressed](/en-us/deployedge/microsoft-edge-edgeupdater-policies-mac#updatessuppressed) | Time period in each day to suppress auto-update check |

## Update

### Update policy override

EdgeUpdater 153.0.4212.0 and later.

### Description for Update

Specifies how EdgeUpdater handles available updates from Microsoft Copilot.

If you enable this policy, EdgeUpdater handles Microsoft Copilot updates according to how you configure the following options:

- Always allow updates: Updates are always applied when found, either by periodic update check or by a manual update check.
- Automatic silent updates only: Updates are applied only when they're found by the periodic update check.
- Manual updates only: Updates are applied only when the user runs a manual update check.
- Updates disabled: Updates are never applied.

If you select manual updates, make sure you periodically check for updates by using the app's manual update mechanism, if available. If you disable updates, periodically check for updates, and distribute them to users.

If you don't enable and configure this policy, EdgeUpdater handles available updates as specified by the [Update policy override](/en-us/deployedge/microsoft-edge-edgeupdater-policies-mac#update) policy.

### Supported values

`0 // Always allow updates` `1 // Automatic silent updates only``2 // Manual updates only``3 // Updates disabled`

## TargetChannel

### Target Channel overrides

EdgeUpdater 153.0.4212.0 and later

### Description for TargetChannel

Specifies which Copilot update channel to use.

This policy controls which update channel Copilot will follow.

If you enable this policy, Copilot will be updated to the channel you configure:

- Stable: Updated to the latest stable version.
- Beta: Updated to the latest beta version.

If you disable or don't configure this policy, Copilot will update to the latest version available for the stable channel.
