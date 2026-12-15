---
source: https://learn.microsoft.com/windows/client-management/copilot-update-policy-control
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bRzIidrGCNxtWLjruOMFWDg1fi8="
last_modified: Fri, 04 Dec 2026 06:37:14 GMT
learn_updated_at: 2026-08-18T15:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/copilot-update-policy-control
sha256: 93029ad8bd58dfe427adeaae628919baa6b26db2ea9359f34c69076695ea7c97
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Copilot update policies for Windows

The latest version of Microsoft Copilot includes the following policies that you can use to control how and when Microsoft Copilot is updated.

For information about Update policies available in Microsoft Copilot for macOS, see [Microsoft Copilot Update policy](copilot-update-policy-control-macos).

Note

This article applies to Microsoft Copilot version 152 or later.

The following tables list all of the update-related group policies available in this release of Microsoft Copilot. Use the links in the table to get more information about specific policies.

## Microsoft Copilot

| Policy name | Caption |
| --- | --- |
| Install | Allow installation |
| Update | Update policy override |
| Uninstall | Specify uninstall behavior for Microsoft Copilot |
| TargetChannel | Target channel override |
| CopilotUnificationAllowed | Allow Copilot unification |

## Additional policies

| Policy name | Caption |
| --- | --- |
| [AutoUpdateCheckPeriodMinutes](/en-us/DeployEdge/microsoft-edge-update-policies#autoupdatecheckperiodminutes) | Auto-update check period override |
| [UpdatesSuppressed](/en-us/DeployEdge/microsoft-edge-update-policies#updatessuppressed) | Time period in each day to suppress auto-update check |
| [ProxyMode](/en-us/DeployEdge/microsoft-edge-update-policies#proxymode) | Choose how to specify a proxy server settings |
| [ProxyPacUrl](/en-us/DeployEdge/microsoft-edge-update-policies#proxypacurl) | URL to proxy.pac file |
| [ProxyServer](/en-us/DeployEdge/microsoft-edge-update-policies#proxyserver) | Address or URL of a proxy server |
| [UpdaterExperimentationAndConfigurationServiceControl](/en-us/DeployEdge/microsoft-edge-update-policies#updaterexperimentationandconfigurationservicecontrol) | Control updater's communication with the Experimentation and Configuration Service |

## Install (Copilot)

### Allow installation

Microsoft Edge Update 1.3.253.25 and later.

### Description for Install (Copilot)

Lets you specify whether Copilot can be installed using Microsoft Edge Update.

If you don't configure this policy, users can install Copilot through Microsoft Edge Update.

If you disable (0) this policy (or set it to 'Installs disabled'), users can't install Copilot through Microsoft Edge Update.

To enable (1) or Force Installs (5), you must also enable [Updater Experimentation And Configuration Service Control](/en-us/deployedge/microsoft-edge-update-policies#updaterexperimentationandconfigurationservicecontrol).

If you enable (1) this policy, users can install Copilot through Microsoft Edge Update.

If you set the policy to Force Installs (Machine-Wide) (5), Copilot will be installed to all machines where Microsoft Edge Update is preinstalled.

### Windows information and settings for Install (Copilot)

Group Policy (ADMX) info

GP unique name: `Install` GP name: `Allow installation` GP path: `Administrative Templates/Microsoft Edge Update/Microsoft Copilot` GP ADMX file name: `copilotupdate.admx`

Windows Registry Settings

Path: `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate` Value Name: `Install{C50565E9-CCCF-44B4-BA15-5AC5C6569197}` Value Type: `REG_DWORD`

Example value:

`0x00000001`

## Update (Copilot)

### Update policy override

Microsoft Edge Update 1.3.253.25 and later.

### Description for Update (Copilot)

Lets you specify whether or not automatic updates are enabled for Copilot. Automatic updates are enabled by default.

If you enable this policy, Microsoft Edge Update handles Copilot updates according to how you configure the following options:

- Always allow updates (1): Updates are automatically downloaded and applied.
- Updates disabled (0): Updates are never downloaded or applied
- If you don't enable this policy, updates are automatically downloaded and applied.

### Windows information and settings for Update (Copilot)

Group Policy (ADMX) info

- GP unique name: `Update`
- GP name: `Update policy override`
- GP path: `Administrative Templates/Microsoft Edge Update/Microsoft Copilot`
- GP ADMX file name: `copilotupdate.admx`

Windows Registry Settings

Path: `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate` Value Name: `Update{C50565E9-CCCF-44B4-BA15-5AC5C6569197}` Value Type: `REG_DWORD`

Example value:

`0x00000001`

## Uninstall (Copilot)

### Specify uninstall behavior for Microsoft Copilot

Microsoft Edge Update 1.3.253.25 and later.

### Description for Uninstall (Copilot)

You can specify whether Copilot (stable channel) is uninstalled, or is blocked from being uninstalled, on domain-joined devices.

If this policy is set to 'Enabled', Copilot is automatically uninstalled on all devices where this policy is deployed. User data is kept on the device. Copilot will be uninstalled the next time Microsoft Edge Update automatically checks for updates.

If this policy is set to 'Enabled and delete user data' (Setting '2'), Copilot is automatically uninstalled on all devices where this policy is deployed, and user data are deleted from the device.

If this policy is set to 'Disabled' (Setting '3'), all users are prevented from uninstalling Copilot where this policy is deployed.

If the policy is 'Not configured' (default setting), all users are able to uninstall Copilot if they choose to do so.

This policy is available only on Windows instances that are joined to a Microsoft® Active Directory® domain.

If Copilot needs to be reinstalled:

- You can set the 'Install' Policy to Force Installs (Machine-Wide) to reinstall Copilot.
- If you set the Install policy to Force Installs (Machine-Wide), and also set the Uninstall policy to Enabled, the Force Installs (Machine-Wide) policy will override the Uninstall policy.

### Windows information and settings for Uninstall (Copilot)

Group Policy (ADMX) info

GP unique name: `Uninstall` GP name: `Specify uninstall behavior for Copilot` GP path: `Administrative Templates/Microsoft Edge Update/Microsoft Copilot` GP ADMX file name: `copilotupdate.admx`

Windows Registry Settings

Path: `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate` Value Name: `Uninstall{C50565E9-CCCF-44B4-BA15-5AC5C6569197}` Value Type: `REG_DWORD`

Example value:

`0x00000001`

## TargetChannel (Copilot)

### Target Channel overrides

Microsoft Edge Update 1.3.253.25 and later

### Description for TargetChannel (Copilot)

Specifies which Copilot update channel to use.

This policy controls which update channel Copilot will follow.

If you enable this policy, Copilot will be updated to the channel you configure:

- Stable: Updated to the latest stable version.
- Beta: Updated to the latest beta version.

If you disable or don't configure this policy, Copilot will update to the latest version available for the stable channel.

This policy is supported only on Windows devices that are joined to a Microsoft® Active Directory® domain.

### Windows information and settings for TargetChannel (Copilot)

Group Policy (ADMX) info

GP unique name: `TargetChannel` GP name: `Target Channel overrides` GP path: `Administrative Templates/Microsoft Edge Update/Applications/Microsoft Copilot` GP ADMX file name: `copilotupdate.admx`

Windows Registry Settings

Path: `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate` Value Name: `TargetChannel{C50565E9-CCCF-44B4-BA15-5AC5C6569197}` Value Type: `REG_SZ`

Example value:

`beta`

## CopilotUnificationAllowed

### Allow Copilot Unification

Microsoft Edge Update 1.3.253.25 and later

### Description for CopilotUnificationAllowed

Lets you specify whether the Microsoft Copilot and Microsoft 365 Copilot applications can be unified using Microsoft Edge Update.

This policy is only effective if you enable [Updater Experimentation And Configuration Service Control](/en-us/deployedge/microsoft-edge-update-policies#updaterexperimentationandconfigurationservicecontrol).

If you enable (1) this policy, the Microsoft Copilot and Microsoft 365 Copilot applications will be unified the next time Microsoft Edge Update automatically checks for updates.

If you disable (0) this policy, or don't configure this policy, the Microsoft Copilot and Microsoft 365 Copilot applications will be unified according to the standard rollout.

This policy is supported only on Windows devices that are joined to a Microsoft® Active Directory® domain.

### Windows information and settings for CopilotUnificationAllowed

Group Policy (ADMX) info

GP unique name: `CopilotUnificationAllowed` GP name: `Allow Copilot Unification` GP path: `Administrative Templates/Microsoft Edge Update/Microsoft Copilot` GP ADMX file name: `copilotupdate.admx`

Windows Registry Settings

Path: `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\EdgeUpdate` Value Name: `CopilotUnificationAllowed{C50565E9-CCCF-44B4-BA15-5AC5C6569197}` Value Type: `REG_DWORD`

Example value:

`0x00000001`
