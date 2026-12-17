---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/edgeworkspacesenabled
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "0eR118bXMTW5v4ly7ZMLrfE55zY="
last_modified: Sun, 06 Dec 2026 20:32:45 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/edgeworkspacesenabled
sha256: 74c88f0a5a2a46b46cc2386d32d8d28c8fd4d36b0b3a97be6db27bcf0e739ec6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation EdgeWorkspacesEnabled

## Enable Workspaces

## Supported versions

- Windows: ≥ 106
- macOS: ≥ 106
- Android: Not supported
- iOS: Not supported

## Description

Microsoft Edge Workspaces helps improve productivity for users in your organization.

If you enable or don't configure this policy, users can access the Microsoft Edge Workspaces feature. If you disable this policy, users won't be able to access the Microsoft Edge Workspaces feature.

To learn more about the feature, see https://go.microsoft.com/fwlink/?linkid=2209950

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Boolean

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: EdgeWorkspacesEnabled
- GP name: Enable Workspaces
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Edge Workspaces settings
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Enabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: EdgeWorkspacesEnabled
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: EdgeWorkspacesEnabled
- Example value:

```xml
<true/>
```
