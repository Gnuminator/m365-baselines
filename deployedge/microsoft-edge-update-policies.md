---
source: https://learn.microsoft.com/deployedge/microsoft-edge-update-policies
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "o/REsv6boJEl6MPxzaIicoKSgfI="
last_modified: Fri, 04 Dec 2026 04:03:11 GMT
learn_updated_at: 2026-10-06T16:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-update-policies
sha256: c7ea86d17b8504658b8a456d94c7a106ba7013feb64398c363750cea2d220fb5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Update Policy Documentation

The latest version of Microsoft Edge includes the following policies that you can use to control how and when Microsoft Edge is updated.

For information about other policies available in Microsoft Edge, check out [Microsoft Edge browser policy reference](microsoft-edge-policies)

Note

This article applies to Microsoft Edge version 77 or later.

## Available policies

These tables list all of the update-related group policies available in this release of Microsoft Edge. Use the links in the table to get more details about specific policies.

| - | - |
| --- | --- |
| Preferences | Proxy Server |
| Microsoft Edge Update | Microsoft Edge Applications |
| Microsoft Edge WebView2 Runtime | Microsoft Copilot |

### Preferences

| Policy Name | Caption |
| --- | --- |
| AutoUpdateCheckPeriodMinutes | Auto-update check period override |
| UpdatesSuppressed | Time period in each day to suppress auto-update check |

### Proxy Server

| Policy Name | Caption |
| --- | --- |
| ProxyMode | Choose how to specify a proxy server settings |
| ProxyPacUrl | URL to proxy.pac file |
| ProxyServer | Address or URL of a proxy server |

### Microsoft Edge Update

| Policy Name | Caption |
| --- | --- |
| UpdaterExperimentationAndConfigurationServiceControl | Control updater's communication with the Experimentation and Configuration Service |

### Microsoft Edge Applications

| Policy Name | Caption |
| --- | --- |
| InstallDefault | Allow installation default |
| UpdateDefault | Update policy override default |
| Install | Allow installation (per channel) |
| Update | Update policy override (per channel) |
| Allowsxs | Allow Microsoft Edge Side by Side browser experience |
| CreateDesktopShortcutDefault | Create Desktop Shortcut upon install default |
| CreateDesktopShortcut | Create Desktop Shortcut upon install (per channel) |
| RollbackToTargetVersion | Rollback to Target version (per channel) |
| TargetVersionPrefix | Target version override (per channel) |
| TargetChannel | Target Channel override (per channel) |
| RemoveDesktopShortcutDefault | Remove Desktop Shortcuts upon update default |
| RemoveDesktopShortcut | Remove Desktop Shortcuts upon update (per channel) |
| EdgePreview | Allow users in the Windows Insider Program to be enrolled in Edge Preview (per channel) |
| EdgePreviewEnrollmentType | Edge Preview Enrollment Type |
| MeteredUpdatesDefault | Let users update all apps on metered connections |
| MeteredUpdates | Let users update on metered connections (per channel) |
| Uninstall | Specify uninstall behavior for Microsoft Edge |

### Microsoft Edge WebView2 Runtime

| Policy Name | Caption |
| --- | --- |
| Install | Allow installation |
| Update | Update policy override |

### Microsoft Copilot

| Policy Name | Caption |
| --- | --- |
| Install | Allow installation |
| Update | Update policy override |
| Uninstall | Specify uninstall behavior for Microsoft Copilot |
| TargetChannel | Target channel override |
| CopilotUnificationAllowed | Allow Copilot Unification |

## Microsoft Edge Applications policies

Back to top

### InstallDefault

#### Allow installation default

>
> Microsoft Edge Update 1.2.145.5 and later

#### Description

You can specify the default behavior of all channels to allow or block Microsoft Edge on domain-joined devices.

You can override this policy for individual channels by enabling (1) the 'Allow installation' policy for specific channels.

If you disable (2) this policy, the installation of Microsoft Edge is blocked. This only affects the installation of Microsoft Edge software when the 'Allow installation' policy is set to Not Configured.

This policy doesn't prevent Microsoft Edge Update from running or prevent users from installing Microsoft Edge software using other methods.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: InstallDefault
- GP name: Allow installation default
- GP path: Administrative Templates/Microsoft Edge Update/Applications
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: InstallDefault
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### UpdateDefault

#### Update policy override default

>
> Microsoft Edge Update 1.2.145.5 and later

#### Description

Lets you specify the default behavior for all channels concerning the way Microsoft Edge Update handles available updates for Microsoft Edge. Can be overridden for individual channels by specifying the 'Update policy override' policy for those specific channels.

If you enable this policy, Microsoft Edge Update handles Microsoft Edge updates according to how you configure the following options:

- Updates disabled (0): Updates are never applied.
- Always allow updates (1) (recommended): Updates are always applied when found, either by periodic update check or by a manual update check.
- Manual updates only (2): Updates are applied only when the user runs a manual update check.
- Automatic silent updates only (3): Updates are applied only when they're found by the periodic update check.

If you select manual updates, make sure you periodically check for updates by using the app's manual update mechanism, if available. If you disable updates, periodically check for updates, and distribute them to users.

If you don't enable and configure this policy, Microsoft Edge Update handles available updates as specified by the 'Update policy override' policy.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: UpdateDefault
- GP name: Update policy override default
- GP path: Administrative Templates/Microsoft Edge Update/Applications
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: UpdateDefault
- Value Type: REG\_DWORD

##### Example value:

```
0x00000003
```

Back to top

### Install

#### Allow installation

>
> Microsoft Edge Update 1.2.145.5 and later

#### Description

Specifies whether a Microsoft Edge channel can be installed on domain-joined devices.

If you enable (1) this policy for a channel, Microsoft Edge won't be blocked from installation.

If you disable (0) this policy for a channel (or set it to 'Installs disabled'), Microsoft Edge is blocked from installation.

If you don't configure this policy for a channel, the 'Allow installation default' policy configuration determines whether users can install that channel of Microsoft Edge.

If you set this policy to Always allow Machine-Wide Installs but not Per-User Installs (4), 'Microsoft Edge' will only be deployed machine-wide.

If you set this policy to Force Installs (Machine-Wide) (5), 'Microsoft Edge' may only be deployed machine-wide if Microsoft Edge Update is preinstalled. Requires Microsoft Edge Update 1.3.155.43 or higher.

If you set this policy to Force Installs (Per-User) (6), 'Microsoft Edge' may only be deployed on a Per-User basis to all machines if Microsoft Edge Update is preinstalled Per-User. Requires Microsoft Edge Update 1.3.155.43 or higher.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Install
- GP name: Allow installation
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Beta
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Canary
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Dev
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): Install{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
    - (Beta): Install{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}
    - (Canary): Install{65C35B14-6C1D-4122-AC46-7148CC9D6497}
    - (Dev): Install{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### Update

#### Update policy override

>
> Microsoft Edge Update 1.2.145.5 and later

#### Description

Specifies how Microsoft Edge Update handles available updates from Microsoft Edge.

If you enable this policy, Microsoft Edge Update handles Microsoft Edge updates according to how you configure the following options:

- Updates disabled (0): Updates are never applied.
- Always allow updates (1) (Recommended): Updates are always applied when found, either by periodic update check or by a manual update check.
- Manual updates only (2): Updates are applied only when the user runs a manual update check. (Not all apps provide an interface for this option.)
- Automatic silent updates only (3): Updates are applied only when they're found by the periodic update check.

If you select manual updates, make sure you periodically check for updates by using the app's manual update mechanism, if available. If you disable updates, periodically check for updates, and distribute them to users.

If you don't enable and configure this policy, Microsoft Edge Update handles available updates as specified by the 'Update policy override default' policy.

See https://go.microsoft.com/fwlink/?linkid=2136406 for more information.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Update
- GP name: Update policy override
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Beta
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Canary
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Dev
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): Update{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
    - (Beta): Update{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}
    - (Canary): Update{65C35B14-6C1D-4122-AC46-7148CC9D6497}
    - (Dev): Update{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### Allowsxs

#### Allow Microsoft Edge Side by Side browser experience

>
> Microsoft Edge Update 1.2.145.5 and later

#### Description

This policy lets a user run Microsoft Edge (Edge HTML) and Microsoft Edge (Chromium-based) side-by-side

If this policy is set to "Not configured", Microsoft Edge (Chromium-based) will replace Microsoft Edge (Edge HTML) after the Microsoft Edge (Chromium-based) stable channel and the November 2019 security updates are installed. This is the same behavior as the "Disabled" setting.

The “Disabled” (0) setting blocks a side-by-side experience and Microsoft Edge (Chromium-based) will replace Microsoft Edge (Edge HTML) after the Microsoft Edge (Chromium-based) stable channel and the November 2019 security updates are installed. This is the same behavior as the “Not Configured” setting.

When this policy is “Enabled” (1), Microsoft Edge (Chromium-based) and Microsoft Edge (Edge HTML) can run side-by-side after Microsoft Edge (Chromium-based) is installed.

For this group policy to take effect, it must be configured before the automatic install of Microsoft Edge (Chromium-based) by Windows Update. Note: ​A user can block the automatic update of Microsoft Edge (Chromium-based) by using the Microsoft Edge (Chromium-based) Blocker Toolkit.

Starting with Windows 10 version 20H2 Microsoft Edge Legacy and the side-by-side browser experience aren't supported.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Allowsxs
- GP name: Allow Microsoft Edge Side by Side browser experience
- GP path: Administrative Templates/Microsoft Edge Update/Applications
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: Allowsxs
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### CreateDesktopShortcutDefault

#### Create Desktop Shortcut upon install default

>
> Microsoft Edge Update 1.3.128.0 and later

#### Description

Lets you specify the default behavior for all channels for creating a desktop shortcut when Microsoft Edge is installed.

If you enable (1) this policy a desktop shortcut is created when Microsoft Edge is installed. If you disable (0) this policy, no desktop shortcut is created when Microsoft Edge is installed. If you don't configure this policy a desktop shortcut to Microsoft Edge will be created during installation. If Microsoft Edge is already installed, this policy has no effect.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: CreateDesktopShortcutDefault
- GP name: Create Desktop Shortcut upon install default
- GP path: Administrative Templates/Microsoft Edge Update/Applications
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: CreateDesktopShortcutDefault
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### CreateDesktopShortcut

#### Create Desktop Shortcut upon install

>
> Microsoft Edge Update 1.3.128.0 and later

#### Description

If you enable (1) this policy a desktop shortcut is created when Microsoft Edge is installed. If you disable (0) this policy, no desktop shortcut is created when Microsoft Edge is installed. If you don't configure this policy a desktop shortcut to Microsoft Edge will be created during installation. If Microsoft Edge is already installed, this policy has no effect.

If you don't configure this policy for a channel, the 'Create Desktop Shortcut upon install default' policy configuration determines shortcut creation when Microsoft Edge is installed.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: CreateDesktopShortcut
- GP name: Create Desktop Shortcut upon install
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Beta
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Canary
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Dev
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): CreateDesktopShortcut{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
    - (Beta): CreateDesktopShortcut{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}
    - (Canary): CreateDesktopShortcut{65C35B14-6C1D-4122-AC46-7148CC9D6497}
    - (Dev): CreateDesktopShortcut{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### RollbackToTargetVersion

#### Roll back to Target version

>
> Microsoft Edge Update 1.3.133.3 and later

#### Description

Specifies that Microsoft Edge Update should rollback installations of Microsoft Edge to the version indicated in 'Target version override'.

This policy has no effect unless 'Target version override' is set and 'Update policy override' is set to one of the ON states (Always allow updates, Automatic silent updates only, Manual updates only).

If you disable (0) this policy or don't configure it, installs that have a version higher than that specified by 'Target version override' will be left as-is.

If you enable (1) this policy, installs that have a current version higher than specified by the 'Target version override' will be downgraded to the target version.

We recommend that users install the latest version of the Microsoft Edge browser to ensure protection by the latest security updates. Roll back to an earlier version risks exposure to known security issues. This policy is meant to be used as a temporary fix to address issues in a Microsoft Edge browser update.

Before temporarily rolling back your browser version, we recommend that you turn on Sync (https://go.microsoft.com/fwlink/?linkid=2133032) for all users in your organization. If you don't turn on Sync, there's a risk of permanent browsing data loss. Use this policy at your own risk.

Note: All versions available for rollback can be viewed here https://aka.ms/EdgeEnterprise.

This policy applies to Microsoft Edge version 86 or later.

See https://go.microsoft.com/fwlink/?linkid=2133918 for more information.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: RollbackToTargetVersion
- GP name: Roll back to Target version
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Beta
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Canary
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Dev
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): RollbackToTargetVersion{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
    - (Beta): RollbackToTargetVersion{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}
    - (Canary): RollbackToTargetVersion{65C35B14-6C1D-4122-AC46-7148CC9D6497}
    - (Dev): RollbackToTargetVersion{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### TargetVersionPrefix

#### Target version override

>
> Microsoft Edge Update 1.3.119.43 and later

#### Description

When this policy is enabled, and auto-update is enabled, Microsoft Edge is updated to the version specified by this policy value.

The policy value must be a specific Microsoft Edge version, for example, 83.0.499.12.

If a device has newer version of Microsoft Edge than the value specified, Microsoft Edge remains on the newer version and not downgrade to the specified version.

If the specified version doesn't exist, or is improperly formatted, then Microsoft Edge will remain on its current version and not update to future versions automatically.

See https://go.microsoft.com/fwlink/?linkid=2136707 for more information.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: TargetVersionPrefix
- GP name: Target version override
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Beta
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Canary
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Dev
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): TargetVersionPrefix{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
    - (Beta): TargetVersionPrefix{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}
    - (Canary): TargetVersionPrefix{65C35B14-6C1D-4122-AC46-7148CC9D6497}
    - (Dev): TargetVersionPrefix{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}
- Value Type: REG\_SZ

##### Example value:

```
83.0.499.12
```

Back to top

### TargetChannel

#### Target Channel overrides

>
> Microsoft Edge Update 1.3.147.1 and later

#### Description

Specifies which Microsoft Edge update channel to use.

This policy controls which update channel Microsoft Edge will follow.

If you enable this policy, Microsoft Edge will be updated to the channel you configure:

- Stable: Updated to the latest stable version.
- Beta: Updated to the latest beta version.
- Dev: Updated to the latest dev version.
- Extended Stable: Updated to the latest extended stable version, which follows a longer release cadence than Stable. For more information, see: [Microsoft Edge channel overview | Microsoft Learn](https://go.microsoft.com/fwlink/?linkid=2163508)

If you disable or don't configure this policy, Microsoft Edge will update to the latest version available for the default channel.

This policy is supported only on Windows devices that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: TargetChannel
- GP name: Target Channel overrides
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): TargetChannel{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
- Value Type: REG\_SZ

##### Example value:

```
dev
```

Back to top

### RemoveDesktopShortcutDefault

#### Remove Desktop Shortcuts upon update default

>
> Microsoft Edge Update 1.3.155.1 and later

#### Description

Lets you specify the default behavior for all channels for creating a desktop shortcut when Microsoft Edge is installed.

If you set this policy to "Force delete system-level Desktop Shortcuts" (1), any existing system-level Microsoft Edge desktop shortcuts are deleted when the browser updates or the machine reboots. If you set this policy to "Force delete system-level and user-level Desktop Shortcuts" (2), any existing system-level Microsoft Edge desktop shortcuts are deleted when the browser updates or the machine reboots and any existing user-level desktop shortcuts are deleted when the browser updates. This includes user-level desktop shortcuts that users might have made themselves. If you don't configure this policy or disable it (0), nothing happens to existing Microsoft Edge desktop shortcuts.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: RemoveDesktopShortcutDefault
- GP name: Remove Desktop Shortcuts upon update default
- GP path: Administrative Templates/Microsoft Edge Update/Applications
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: RemoveDesktopShortcutDefault
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### RemoveDesktopShortcut

#### Remove Desktop Shortcuts upon update

>
> Microsoft Edge Update 1.3.155.1 and later

#### Description

If you set this policy to "Force delete system-level Desktop Shortcuts" (1), any existing system-level Microsoft Edge desktop shortcuts are deleted when the browser updates or the machine reboots. If you set this policy to "Force delete system-level and user-level Desktop Shortcuts" (2), any existing system-level Microsoft Edge desktop shortcuts are deleted when the browser updates or the machine reboots and any existing user-level desktop shortcuts are deleted when the browser updates. This includes user-level desktop shortcuts that users might have made themselves. If you don't configure this policy or disable it (0), nothing happens to existing Microsoft Edge desktop shortcuts.

If you don't configure this policy for a channel, the 'Remove Desktop Shortcuts upon update default' policy configuration determines desktop shortcut removal.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: RemoveDesktopShortcut
- GP name: Remove Desktop Shortcuts upon update
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Beta
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Canary
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Dev
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): RemoveDesktopShortcut{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
    - (Beta): RemoveDesktopShortcut{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}
    - (Canary): RemoveDesktopShortcut{65C35B14-6C1D-4122-AC46-7148CC9D6497}
    - (Dev): RemoveDesktopShortcut{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### EdgePreview

#### Allow users in the Windows Insider Program to be enrolled in Edge Preview

>
> Microsoft Edge Update 1.3.168.21 and later

#### Description

Lets you specify whether users in the Windows Insider Program are enrolled in Edge Preview via Microsoft Edge Update.

- If you enable (1) this policy, users in the Windows Insider Program are enrolled in Edge Preview via Microsoft Edge Update.
- If you disable (0) this policy, users in the Windows Insider Program can't be enrolled in Edge Preview via Microsoft Edge Update.
- If you don't configure this policy, users in the Windows Insider Program are enrolled in Edge Preview via Microsoft Edge Update by default.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: EdgePreview
- GP name: Allow users in the Windows Insider Program to be enrolled in Edge Preview
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Beta
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Canary
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Dev
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): EdgePreview{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
    - (Beta): EdgePreview{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}
    - (Canary): EdgePreview{65C35B14-6C1D-4122-AC46-7148CC9D6497}
    - (Dev): EdgePreview{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### EdgePreviewEnrollmentType

#### Edge Preview Enrollment Type

>
> Microsoft Edge Update 1.3.221.3 and later

#### Description

Specifies how a device is enrolled in Edge Preview.

This policy is only effective if the [TargetChannel](/en-us/deployedge/microsoft-edge-update-policies#targetchannel) policy is set to Beta or Dev.

If you set this policy to Allow Opt-out (1) or don’t configure it, the channel in the Edge Stable application will be determined by TargetChannel. End users will be able to exit the Edge Preview experience, to return to the Stable channel, at any time.

If you set this policy to Required (3), the channel within the Edge Stable application is determined by TargetChannel. End users won't be able to leave the Edge Preview experience.

This policy is available on Microsoft Edge version 143.0.3650.66 or later, and applies only to Windows devices joined to a Microsoft® Active Directory® domain.

For more details, see: https://go.microsoft.com/fwlink/?linkid=2348937.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: EdgePreviewEnrollmentType
- GP name: Edge Preview Enrollment Type
- GP path: Administrative Templates/Microsoft Edge Update/Applications
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: EdgePreviewEnrollmentType
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

### MeteredUpdatesDefault

#### Let users update all apps on metered connections

>
> Microsoft Edge Update 1.3.179.5 and later

#### Description

Specifies whether Microsoft Edge Update updates on connections marked as metered, such as cellular connections or others where data usage is controlled for all apps.

If you don't enable and configure this policy, updates occur based the 'Download Updates over metered connections' toggle in the About Page of the Microsoft Edge browser. If a user doesn't make a choice, the Windows setting is used. You can find out more about the Windows setting here: [/windows/client-management/mdm/policy-csp-update#allowautowindowsupdatedownloadovermeterednetwork](/en-us/windows/client-management/mdm/policy-csp-update#allowautowindowsupdatedownloadovermeterednetwork)

Always allow updates (2): Updates are always downloaded when found, either by automatic update check or by a manual update check.

Updates disabled (1): Updates aren't downloaded when using a metered connection.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: MeteredUpdatesDefault
- GP name: Let users update all apps on metered connections
- GP path: Administrative Templates/Microsoft Edge Update/Applications
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: MeteredUpdatesDefault
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### MeteredUpdates

#### Let users update on metered connections

>
> Microsoft Edge Update 1.3.179.5 and later

#### Description

Specifies whether Microsoft Edge Update updates on connections marked as metered, such as cellular connections or others where data usage is controlled for the Microsoft Edge browser.

If you don't enable and configure this policy, updates occur based the 'Download Updates over metered connections' toggle in the About Page of the Microsoft Edge browser. If a user doesn't make a choice, the Windows setting is used. You can find out more about the Windows setting here: [/windows/client-management/mdm/policy-csp-update#allowautowindowsupdatedownloadovermeterednetwork](/en-us/windows/client-management/mdm/policy-csp-update#allowautowindowsupdatedownloadovermeterednetwork)

Always allow updates (2): Updates are always downloaded when found, either by automatic update check or by a manual update check.

Disable updates (1): Updates aren't downloaded when using a metered connection.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: MeteredUpdates
- GP name: Let users update on metered connections
- GP path:
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Beta
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Canary
    - Administrative Templates/Microsoft Edge Update/Applications/Microsoft Edge Dev
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): MeteredUpdates{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}
    - (Beta): MeteredUpdates{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}
    - (Canary): MeteredUpdates{65C35B14-6C1D-4122-AC46-7148CC9D6497}
    - (Dev): MeteredUpdates{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### Uninstall

#### Specify uninstall behavior for Microsoft Edge

>
> Microsoft Edge Update 1.3.193.5 and later

#### Description

You can specify whether Microsoft Edge (stable channel) is uninstalled, or is blocked from being uninstalled, on domain-joined devices in the European Economic Area (EEA).

If this policy is set to 'Enabled', Microsoft Edge is automatically uninstalled on all devices in the EEA where this policy is deployed. User data is kept on the device. Microsoft Edge will be uninstalled the next time Microsoft Edge Update automatically checks for updates. If Microsoft Edge is uninstalled from the devices, applications, widgets (for example, News, Search, and Weather) or any other Progressive Web Applications (PWAs) that depend on Microsoft Edge will no longer be available.

If this policy is set to 'Enabled and delete user data' (Setting '2'), Microsoft Edge is automatically uninstalled on all devices in the EEA where this policy is deployed, and user data are deleted from the device.

If this policy is set to 'Disabled' (Setting '3'), all users in the EEA are prevented from uninstalling Microsoft Edge where this policy is deployed.

If the policy is 'Not configured' (default setting), a user's Windows region setting determines whether they can uninstall Microsoft Edge on a domain-joined device. Only users in EEA countries are able to uninstall Microsoft Edge if they choose to do so. Users outside of this area won't be able to uninstall Microsoft Edge.

This policy is available only on Home, Pro, Pro Education, Pro for Workstations, Enterprise, Education, and Enterprise multi-session editions of Windows 10 22H2 and Windows 11 23H2 and later versions.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

If Microsoft Edge needs to be reinstalled:

- You can set the 'Install' Policy to Force Installs (Machine-Wide) to reinstall Microsoft Edge.
- If you set the Install policy to Force Installs (Machine-Wide), and also set the Uninstall policy to Enabled, the Force Installs (Machine-Wide) policy will override the Uninstall policy.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Uninstall
- GP name: Specify uninstall behavior for Microsoft Edge
- GP path: Administrative Templates/Microsoft Edge Update/Applications
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - (Stable): Uninstall{56eb18f8-b008-4cbd-b6d2-8c97fe7e9062}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

## Preferences policies

These policies apply to Microsoft Edge Update (the updater), rather than to a single application.

Back to top

### AutoUpdateCheckPeriodMinutes

#### Auto-update check period override

>
> Microsoft Edge Update 1.2.145.5 and later

#### Description

Minimum number of minutes between automatic update checks.

Set this policy to the value 0 to disable all periodic network traffic by Microsoft Edge Update. This isn't recommended, as it prevents Microsoft Edge Update itself from receiving stability and security updates.

The 'Update policy override default' and per-application 'Update policy override' settings should be used to manage application updates rather than this setting.

The values for this policy can range from 0 to 43200.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: AutoUpdateCheckPeriodMinutes
- GP name: Auto-update check period override
- GP path: Administrative Templates/Microsoft Edge Update/Preferences
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: AutoUpdateCheckPeriodMinutes
- Value Type: REG\_DWORD

##### Example value:

```
0x00000578
```

Back to top

### UpdatesSuppressed

#### Time period in each day to suppress auto-update check

>
> Microsoft Edge Update 1.3.33.5 and later

#### Description

If you enable this policy, update checks are suppressed each day starting at Hour:Minute for a period of Duration (in minutes). Duration isn't affected by daylight saving time. For example, if the start time is 22:00 and the duration is 480 minutes, updates will be suppressed for exactly 8 hours, regardless of whether daylight saving time starts or ends during this period.

If you disable or don't configure this policy, update checks aren't suppressed during any specific period.

The values for this policy can range from 0 to 23 for hours, 0 to 59 for minutes and 0 to 960 for duration in minutes.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: UpdatesSuppressed
- GP name: Time period in each day to suppress auto-update check
    - Options { Hour, Minute, Duration }
- GP path: Administrative Templates/Microsoft Edge Update/Preferences
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - UpdatesSuppressedDurationMin
    - UpdatesSuppressedStartHour
    - UpdatesSuppressedStartMin
- Value Type: REG\_DWORD

##### Example value:

```
duration   : 0x0000003c
start hour : 0x00000001
start min  : 0x00000002
```

Back to top

## Proxy Server policies

These policies apply to Microsoft Edge Update (the updater), rather than to a single application.

Back to top

### ProxyMode

#### Choose how to specify a proxy server settings

>
> Microsoft Edge Update 1.3.21.81 and later

#### Description

Allows you to specify the proxy server settings that are used by Microsoft Edge Update.

If you enable this policy, you can choose between the following proxy server options:

- If you choose to never use a proxy server and always connect directly, all other options are ignored.
- If you choose to use system proxy settings or auto-detect the proxy server, all other options are ignored.
- If you choose fixed server proxy mode, you can specify further options in 'Address or URL of a proxy server' policy.
- If you choose to use a .pac proxy script, you must specify the URL for the script in 'URL to proxy .pac file' policy.

If you enable this policy, users in your organization can't change the proxy settings in Microsoft Edge Update.

If you disable or don't configure this policy, no proxy server settings are configured, but users in your organization can choose their own proxy settings for Microsoft Edge Update.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: ProxyMode
- GP name: Choose how to specify a proxy server settings
- GP path: Administrative Templates/Microsoft Edge Update/Proxy Server
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: ProxyMode
- Value Type: REG\_SZ

##### Example value:

```
fixed_servers
```

Back to top

### ProxyPacUrl

#### URL to proxy.pac file

>
> Microsoft Edge Update 1.3.21.81 and later

#### Description

Allows you to specify a URL for a proxy autoconfig (PAC) file.

If you enable this policy, you can specify a URL for a PAC file to automate how Microsoft Edge Update selects the appropriate proxy server for fetching a particular website.

This policy is applied only if you have specified manual proxy settings in the 'Choose how to specify a proxy server settings' policy.

Don't configure this policy if you have selected a proxy setting other than manual in the 'Choose how to specify a proxy server settings' policy.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: ProxyPacUrl
- GP name: URL to proxy.pac file
- GP path: Administrative Templates/Microsoft Edge Update/Proxy Server
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: ProxyPacUrl
- Value Type: REG\_SZ

##### Example value:

```
https://www.microsoft.com
```

Back to top

### ProxyServer

#### Address or URL of a proxy server

>
> Microsoft Edge Update 1.3.21.81 and later

#### Description

Allows you to specify the URL of the proxy server for Microsoft Edge Update to use.

If you enable this policy, you can set the proxy server URL used by Microsoft Edge Update in your organization.

This policy is applied only if you have selected manual proxy settings in the 'Choose how to specify a proxy server settings' policy.

Don't configure this policy if you have selected a proxy setting other than manual in the 'Choose how to specify a proxy server settings' policy.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: ProxyServer
- GP name: Address or URL of a proxy server
- GP path: Administrative Templates/Microsoft Edge Update/Proxy Server
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: ProxyServer
- Value Type: REG\_SZ

##### Example value:

```
https://www.microsoft.com
```

Back to top

## Microsoft Edge Update policies

These policies apply to Microsoft Edge Update (the updater), rather than to a single application.

Back to top

### UpdaterExperimentationAndConfigurationServiceControl

#### Control updater's communication with the Experimentation and Configuration Service

>
> Microsoft Edge Update 1.3.145.1 and later

#### Description

In Microsoft Edge Update, the Experimentation and Configuration Service is used to deploy experimentation payload.

Experimentation payload consists of a list of early in development features that Microsoft is enabling for testing and feedback.

If you enable (1) this policy, experimentation payload is downloaded from the Experimentation and Configuration Service.

If you disable (0) this policy, communication with the Experimentation and Configuration Service is stopped completely.

If you don't configure this policy, on a managed device the behavior is same as policy 'disabled'.

If you don't configure this policy, on an unmanaged device the behavior is same as policy 'enabled'.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: UpdaterExperimentationAndConfigurationServiceControl
- GP name: Control updater's communication with the Experimentation and Configuration Service
- GP path: Administrative Templates/Microsoft Edge Update/Microsoft Edge Update
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: UpdaterExperimentationAndConfigurationServiceControl
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

## Microsoft Edge WebView2 Runtime policies

Back to top

### Install (WebView)

#### Allow installation

>
> Microsoft Edge Update 1.3.127.1 and later

#### Description

Lets you specify whether the WebView2 Runtime can be installed using Microsoft Edge Update.

If you enable (1) this policy, users can install the WebView2 Runtime through Microsoft Edge Update.

If you disable (0) this policy (or set it to 'Installs disabled'), users can't install the WebView2 Runtime through Microsoft Edge Update.

If you set this policy to Always allow Machine-Wide Installs but not Per-User Installs (4), the WebView2 Runtime will only be deployed machine-wide.

If you set the policy to Force Installs (Machine-Wide) (5), users can install the WebView2 Runtime to all machines where Microsoft Edge Update is preinstalled. Requires Microsoft Edge Update 1.3.155.43 or higher.

If you don't configure this policy, the WebView2 Runtime will be installed through Microsoft Edge Update.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Install
- GP name: Allow installation
- GP path: Administrative Templates/Microsoft Edge Update/Microsoft Edge WebView2 Runtime
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - Install{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### Update (WebView)

#### Update policy override

>
> Microsoft Edge Update 1.3.127.1 and later

#### Description

Lets you specify whether or not automatic updates are enabled for the WebView2 Runtime. The WebView2 Runtime is a component used by applications to display web content. Automatic updates are enabled by default. Disabling automatic updates for the WebView2 Runtime might cause compatibility issues with applications that depend on this component.

If you enable this policy, Microsoft Edge Update handles the WebView2 Runtime updates according to how you configure the following options:

- Always allow updates (1): Updates are automatically downloaded and applied
- Updates disabled (0): Updates are never downloaded or applied

If you don't enable this policy, updates are automatically downloaded and applied.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Update
- GP name: Update policy override
- GP path: Administrative Templates/Microsoft Edge Update/Microsoft Edge WebView2 Runtime
- GP ADMX file name: msedgeupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name:
    - Update{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

## Microsoft Copilot policies

Back to top

### Install (Copilot)

#### Allow installation

>
> Microsoft Edge Update 1.3.253.25 and later

#### Description

Lets you specify whether Copilot can be installed using Microsoft Edge Update. If you don't configure this policy, users can install Copilot through Microsoft Edge Update. If you disable (0) this policy (or set it to 'Installs disabled'), users can't install Copilot through Microsoft Edge Update. To enable (1) or Force Installs (5), you must also enable [Updater Experimentation And Configuration Service Control](/en-us/deployedge/microsoft-edge-update-policies#updaterexperimentationandconfigurationservicecontrol). If you enable (1) this policy, users can install Copilot through Microsoft Edge Update. If you set the policy to Force Installs (Machine-Wide) (5), Copilot will be installed to all machines where Microsoft Edge Update is preinstalled.

If you don't configure this policy, users can install Copilot through Microsoft Edge Update.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Install
- GP name: Allow installation
- GP path: Administrative Templates/Microsoft Edge Update/Microsoft Copilot
- GP ADMX file name: copilotupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: Install{C50565E9-CCCF-44B4-BA15-5AC5C6569197}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### Update (Copilot)

#### Update policy override

>
> Microsoft Edge Update 1.3.253.25 and later

#### Description

Lets you specify whether or not automatic updates are enabled for Copilot. Automatic updates are enabled by default.

If you enable this policy, Microsoft Edge Update handles Copilot updates according to how you configure the following options:

- Always allow updates (1): Updates are automatically downloaded and applied
- Updates disabled (0): Updates are never downloaded or applied

If you don't enable this policy, updates are automatically downloaded and applied.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Update
- GP name: Update policy override
- GP path: Administrative Templates/Microsoft Edge Update/Microsoft Copilot
- GP ADMX file name: copilotupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: Update{C50565E9-CCCF-44B4-BA15-5AC5C6569197}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### Uninstall (Copilot)

#### Specify uninstall behavior for Microsoft Copilot

>
> Microsoft Edge Update 1.3.253.25 and later

#### Description

You can specify whether Copilot (stable channel) is uninstalled, or is blocked from being uninstalled, on domain-joined devices.

If this policy is set to 'Enabled', Copilot is automatically uninstalled on all devices where this policy is deployed. User data is kept on the device. Copilot will be uninstalled the next time Microsoft Edge Update automatically checks for updates.

If this policy is set to 'Enabled and delete user data' (Setting '2'), Copilot is automatically uninstalled on all devices where this policy is deployed, and user data are deleted from the device.

If this policy is set to 'Disabled' (Setting '3'), all users are prevented from uninstalling Copilot where this policy is deployed.

If the policy is 'Not configured' (default setting), all users are able to uninstall Copilot if they choose to do so.

This policy is available only on Home, Pro, Pro Education, Pro for Workstations, Enterprise, Education, and Enterprise multi-session editions of Windows 10 22H2 and Windows 11 23H2 and later versions.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

If Copilot needs to be reinstalled:

- You can set the 'Install' Policy to Force Installs (Machine-Wide) to reinstall Copilot.
- If you set the Install policy to Force Installs (Machine-Wide), and also set the Uninstall policy to Enabled, the Force Installs (Machine-Wide) policy will override the Uninstall policy.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: Uninstall
- GP name: Specify uninstall behavior for Copilot
- GP path: Administrative Templates/Microsoft Edge Update/Microsoft Copilot
- GP ADMX file name: copilotupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: Uninstall{C50565E9-CCCF-44B4-BA15-5AC5C6569197}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top

### TargetChannel (Copilot)

#### Target Channel overrides

>
> Microsoft Edge Update 1.3.253.25 and later

#### Description

Specifies which Copilot update channel to use.

This policy controls which update channel Copilot will follow.

If you enable this policy, Copilot will be updated to the channel you configure:

- Stable: Updated to the latest stable version.
- Beta: Updated to the latest beta version.

If you disable or don't configure this policy, Copilot will update to the latest version available for the stable channel.

This policy is supported only on Windows devices that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: TargetChannel
- GP name: Target Channel overrides
- GP path: Administrative Templates/Microsoft Edge Update/Applications/Microsoft Copilot
- GP ADMX file name: copilotupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: TargetChannel{C50565E9-CCCF-44B4-BA15-5AC5C6569197}
- Value Type: REG\_SZ

##### Example value:

```
beta
```

Back to top

### CopilotUnificationAllowed

#### Allow Copilot Unification

>
> Microsoft Edge Update 1.3.253.25 and later

#### Description

Lets you specify whether the Microsoft Copilot and Microsoft 365 Copilot applications can be unified using Microsoft Edge Update. This policy is only effective if you enable [Updater Experimentation And Configuration Service Control](/en-us/deployedge/microsoft-edge-update-policies#updaterexperimentationandconfigurationservicecontrol). If you enable (1) this policy, the Microsoft Copilot and Microsoft 365 Copilot applications will be unified the next time Microsoft Edge Update automatically checks for updates. If you disable (0) this policy, or don’t configure this policy, the Microsoft Copilot and Microsoft 365 Copilot applications will be unified according to the standard rollout. This policy is supported only on Windows devices that are joined to a Microsoft® Active Directory® domain.

#### Windows information and settings

##### Group Policy (ADMX) info

- GP unique name: CopilotUnificationAllowed
- GP name: Allow Copilot Unification
- GP path: Administrative Templates/Microsoft Edge Update/Microsoft Copilot
- GP ADMX file name: copilotupdate.admx

##### Windows Registry Settings

- Path: HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate
- Value Name: CopilotUnificationAllowed{C50565E9-CCCF-44B4-BA15-5AC5C6569197}
- Value Type: REG\_DWORD

##### Example value:

```
0x00000001
```

Back to top
