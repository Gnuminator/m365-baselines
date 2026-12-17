---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/syncdisabled
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "Sck9S6v7LYR80FmZVO+OeMnhNvY="
last_modified: Fri, 04 Dec 2026 05:24:53 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/syncdisabled
sha256: 4a367a1b51b4caf2db847186f524ccd5b76b852a93f2cff29cbe4ac3de287b4d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation SyncDisabled

## Disable synchronization of data using Microsoft sync services

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 142
- iOS: ≥ 142

## Description

Disables data synchronization in Microsoft Edge. This policy also prevents the sync consent prompt from appearing.

This policy disables cloud synchronization only and has no impact on the [RoamingProfileSupportEnabled](roamingprofilesupportenabled) policy.

If you don't set this policy or apply it as recommended, users can turn on or turn off sync. If you apply this policy as mandatory, users won't be able to turn on sync.

## Supported features

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Boolean

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: SyncDisabled
- GP name: Disable synchronization of data using Microsoft sync services
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)
- GP ADMX file name: MSEdge.admx

#### Example value

```
Enabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: SyncDisabled
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: SyncDisabled
- Example value:

```xml
<true/>
```

## Android information and settings

- Preference Key name: SyncDisabled
- Example value:

```
true
```

## iOS information and settings

- Preference Key name: SyncDisabled
- Example value:

```xml
<true/>
```
