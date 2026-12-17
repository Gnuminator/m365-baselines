---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/forcesync
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "PvQ7zF/FhD92+6SkEp/rQLzLskA="
last_modified: Sat, 05 Dec 2026 19:53:15 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/forcesync
sha256: 162e376442b5162cc9807acbb8de9439d6baaf04401cb2e9d30beb14649a6d33
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ForceSync

## Force synchronization of browser data and do not show the sync consent prompt

## Supported versions

- Windows: ≥ 86
- macOS: ≥ 86
- Android: Not supported
- iOS: Not supported

## Description

Forces data synchronization in Microsoft Edge. This policy also prevents the user from turning off sync.

If you don't configure this policy, users can turn on or turn off sync. If you enable this policy, users can't turn off sync.

For this policy to work as intended, [BrowserSignin](browsersignin) policy must not be configured, or must be set to enabled. If [BrowserSignin](browsersignin) is set to disabled, then [ForceSync](forcesync) doesn't take affect.

[SyncDisabled](syncdisabled) must not be configured or must be set to False. If this policy is set to True, [ForceSync](forcesync) doesn't take affect. If you wish to ensure specific datatypes sync or don't sync, use the [ForceSyncTypes](forcesynctypes) policy and [SyncTypesListDisabled](synctypeslistdisabled) policy, respectively.

0 = Do not automatically start sync and show the sync consent (default) 1 = Force sync to turn on for Azure AD/Azure AD-Degraded user profile and do not show the sync consent prompt

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Boolean

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: ForceSync
- GP name: Force synchronization of browser data and do not show the sync consent prompt
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Enabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: ForceSync
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: ForceSync
- Example value:

```xml
<true/>
```
