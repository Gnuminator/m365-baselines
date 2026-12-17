---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensionallowedtypes
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "3zL54vd/Q6jBBSj67Hvq5AJVjkg="
last_modified: Fri, 04 Dec 2026 16:01:26 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/extensionallowedtypes
sha256: 786978c5f1278a5f3910bb587afa682cad8ccf37b78ed5fdf24371b93e4e9f9a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ExtensionAllowedTypes

## Configure allowed extension types

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Setting the policy controls which apps and extensions can be installed in Microsoft Edge, which hosts they can interact with, and limits runtime access.

If you don't set this policy, there aren't any restrictions on acceptable extension and app types.

Extensions and apps, which have a type that's not on the list can't be installed. Each value should be one of these strings:

- "extension"
- "theme"
- "user\_script"
- "hosted\_app"

See the Microsoft Edge extensions documentation for more information about these types.

Note: This policy also affects extensions and apps to be force-installed using [ExtensionInstallForcelist](extensioninstallforcelist).

Starting in Microsoft Edge version 149, the [Microsoft365CopilotChatIconEnabled](microsoft365copilotchaticonenabled) policy controls the display of Copilot in the toolbar.

Policy options mapping:

- extension (extension) = Extension
- theme (theme) = Theme
- user\_script (user\_script) = User script
- hosted\_app (hosted\_app) = Hosted app
- legacy\_packaged\_app (legacy\_packaged\_app) = Legacy packaged app
- platform\_app (platform\_app) = Platform app

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- extension = Extension
- theme = Theme
- user\_script = User script
- hosted\_app = Hosted app
- legacy\_packaged\_app = Legacy packaged app
- platform\_app = Platform app

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- List of strings

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: ExtensionAllowedTypes
- GP name: Configure allowed extension types
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Extensions
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Hosted app
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\ExtensionAllowedTypes
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\ExtensionAllowedTypes\1 =

```
hosted_app
```

## Mac information and settings

- Preference Key name: ExtensionAllowedTypes
- Example value:

```xml
<array>
  <string>hosted_app</string>
</array>
```
