---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallblocklist
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "oJuxZG4yV8c9cEpObEQqu6FuyMo="
last_modified: Fri, 04 Dec 2026 10:01:18 GMT
learn_updated_at: 2026-09-28T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/extensioninstallblocklist
sha256: b02147ced93828b2c86742490d6dedfd1e089c2d1bf887e8ae8ca75379461007
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ExtensionInstallBlocklist

## Control which extensions cannot be installed

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Lets you specify which extensions the users CANNOT install. Extensions already installed will be disabled if blocked, without a way for the user to enable them. After a disabled extension is removed from the blocklist it will automatically get re-enabled.

A blocklist value of '\*' means all extensions are blocked by default. Extensions that are explicitly listed in the allowlist are allowed if they are signed (packed). All unpacked extensions are blocked.

If this policy isn't set, the user can install any extension in Microsoft Edge.

Starting in Microsoft Edge version 149, the [Microsoft365CopilotChatIconEnabled](microsoft365copilotchaticonenabled) policy controls the display of Copilot in the toolbar.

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

- GP unique name: ExtensionInstallBlocklist
- GP name: Control which extensions cannot be installed
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Extensions
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
extension_id1
```

```
extension_id2
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallBlocklist
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallBlocklist\1 =

```
extension_id1
```

SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallBlocklist\2 =

```
extension_id2
```

## Mac information and settings

- Preference Key name: ExtensionInstallBlocklist
- Example value:

```xml
<array>
  <string>extension_id1</string>
  <string>extension_id2</string>
</array>
```
