---
source: https://learn.microsoft.com/deployedge/microsoft-edge-edgeupdater-policies-mac
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "rWYh9r4o2m6GYHt5kxvKR2hlv1Q="
last_modified: Fri, 04 Dec 2026 23:18:33 GMT
learn_updated_at: 2026-12-04T20:28:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-edgeupdater-policies-mac
sha256: e31ce475fb81381eeb6c9d2e3c3dd430f79a83d7429fbdc415608541e9af4b90
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge - EdgeUpdater Policy Documentation

The latest version of Microsoft Edge includes the following policies that you can use to control how and when Microsoft Edge is updated.

For information about other policies available in Microsoft Edge, check out [Microsoft Edge browser policy reference](microsoft-edge-policies)

For information about Update policies available in Microsoft Edge for Windows, check out [Microsoft Edge Update policy reference](/en-us/deployedge/microsoft-edge-update-policies).

For an example of how to use a plist to deploy the policies in this document, check out [Update configuration example](/en-us/deployedge/edge-learnmore-edgeupdater-for-macos#update-configuration-example)

Note

This article applies to Microsoft Edge version 113 or later.

## Available policies

These tables list all of the update-related group policies available in this release of Microsoft Edge. Use the links in the table to get more details about specific policies.

| - | - | - |
| --- | --- | --- |
| Preferences | Microsoft Edge Applications | Microsoft Copilot |

### Preferences

| Policy Name | Caption |
| --- | --- |
| AutoUpdateCheckPeriodMinutes | Auto-update check period override |
| UpdatesSuppressed | Time period in each day to suppress auto-update check |

### Microsoft Edge Applications

| Policy Name | Caption |
| --- | --- |
| UpdateDefault | Update policy override default |
| Update | Update policy override (per channel) |
| TargetChannel | Target channel override |

### Microsoft Copilot

| Policy Name | Caption |
| --- | --- |
| Update | Update policy override (per channel) |
| TargetChannel | Target channel override |

## Preferences policies

Back to top

### AutoUpdateCheckPeriodMinutes

#### Auto-update check period override

>
> EdgeUpdater 109.0.1518.107 and later

#### Description

Minimum number of minutes between automatic update checks.

Set this policy to the value 0 to disable all periodic network traffic by EdgeUpdater. This is not recommended, as it prevents EdgeUpdater itself from receiving stability and security updates.

The 'Update policy override default' and per-application 'Update policy override' settings should be used to manage application updates rather than this setting.

##### Supported values:

```
0   // disable all periodic network traffic by EdgeUpdater
```

Back to top

### UpdatesSuppressed

#### Time period in each day to suppress auto-update check

>
> EdgeUpdater 109.0.1518.107 and later

#### Description

If you enable this policy, update checks are suppressed each day starting at Hour:Minute for a period of Duration (in minutes). Duration isn't affected by daylight saving time. For example, if the start time is 22:00 and the duration is 480 minutes, updates will be suppressed for exactly 8 hours, regardless of whether daylight saving time starts or ends during this period.

If you disable or don't configure this policy, update checks aren't suppressed during any specific period.

##### Example value:

```
duration   : 60 //60 minutes
start hour : 1
start min  : 2 //1:02 am
```

Back to top

## Microsoft Edge Applications policies

Back to top

### UpdateDefault

#### Update policy override default

>
> EdgeUpdater 109.0.1518.107 and later

#### Description

Lets you specify the default behavior for all channels concerning the way EdgeUpdater handles available updates for Microsoft Edge. Can be overridden for individual channels by specifying the 'Update policy override' policy for those specific channels.

If you enable this policy, EdgeUpdater handles Microsoft Edge updates according to how you configure the following options:

- Always allow updates: Updates are always applied when found, either by periodic update check or by a manual update check.
- Automatic silent updates only: Updates are applied only when they're found by the periodic update check.
- Manual updates only: Updates are applied only when the user runs a manual update check.
- Updates disabled: Updates are never applied.

If you select manual updates, make sure you periodically check for updates by using the app's manual update mechanism, if available. If you disable updates, periodically check for updates, and distribute them to users.

If you don't enable and configure this policy, EdgeUpdater handles available updates as specified by the 'Update policy override' policy.

##### Supported values:

```
0 // Always allow updates
1 // Automatic silent updates only
2 // Manual updates only
3 // Updates disabled
```

Back to top

### Update

#### Update policy override

>
> EdgeUpdater 109.0.1518.107 and later

#### Description

Specifies how EdgeUpdater handles available updates from Microsoft Edge.

If you enable this policy, EdgeUpdater handles Microsoft Edge updates according to how you configure the following options:

- Always allow updates: Updates are always applied when found, either by periodic update check or by a manual update check.
- Automatic silent updates only: Updates are applied only when they're found by the periodic update check.
- Manual updates only: Updates are applied only when the user runs a manual update check.
- Updates disabled: Updates are never applied.

If you select manual updates, make sure you periodically check for updates by using the app's manual update mechanism, if available. If you disable updates, periodically check for updates, and distribute them to users.

If you don't enable and configure this policy, EdgeUpdater handles available updates as specified by the 'Update policy override' policy.

##### Supported values:

```
0 // Always allow updates
1 // Automatic silent updates only
2 // Manual updates only
3 // Updates disabled
```

### TargetChannel

#### Target Channel overrides

>
> EdgeUpdater 155.0.4271.0 and later

#### Description

Specifies which Microsoft Edge update channel to use.

This policy controls which update channel Microsoft Edge will follow.

If you enable this policy, Microsoft Edge will be updated to the channel you configure:

- Stable: Updated to the latest stable version.
- Beta: Updated to the latest beta version.
- Extended Stable: Updated to the latest extended stable version, which follows a longer release cadence than Stable. For more information, see: [Microsoft Edge channel overview | Microsoft Learn](/en-us/deployedge/microsoft-edge-channels#extended-stable-channel)

If you disable or don't configure this policy, Microsoft Edge will update to the latest version available for the stable channel.

Back to top

## Microsoft Copilot policies

Back to top

Use the following policies to control how and when Microsoft Copilot is updated on macOS.

### Update (Copilot)

#### Update policy override

>
> EdgeUpdater 153.0.4212.0 and later.

#### Description

Specifies how EdgeUpdater handles available updates from Microsoft Copilot.

If you enable this policy, EdgeUpdater handles Microsoft Copilot updates according to how you configure the following options:

- Always allow updates: Updates are always applied when found, either by periodic update check or by a manual update check.
- Automatic silent updates only: Updates are applied only when they're found by the periodic update check.
- Manual updates only: Updates are applied only when the user runs a manual update check.
- Updates disabled: Updates are never applied.

If you select manual updates, make sure you periodically check for updates by using the app's manual update mechanism, if available. If you disable updates, periodically check for updates, and distribute them to users.

If you don't enable and configure this policy, EdgeUpdater handles available updates as specified by the 'Update policy override' policy.

##### Supported values:

```
0 // Always allow updates
1 // Automatic silent updates only
2 // Manual updates only
3 // Updates disabled
```

Back to top

### TargetChannel (Copilot)

#### Target Channel overrides

>
> EdgeUpdater 153.0.4212.0 and later

#### Description

Specifies which Copilot update channel to use.

This policy controls which update channel Copilot will follow.

If you enable this policy, Copilot will be updated to the channel you configure:

- Stable: Updated to the latest stable version.
- Beta: Updated to the latest beta version.

If you disable or don't configure this policy, Copilot will update to the latest version available for the stable channel.

Back to top
