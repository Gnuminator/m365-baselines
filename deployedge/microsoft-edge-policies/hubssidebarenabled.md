---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/hubssidebarenabled
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "j6rTwtqZU3tohWt9HQ2asGMyv64="
last_modified: Fri, 04 Dec 2026 07:51:01 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/hubssidebarenabled
sha256: a4ee223ca825b4079293469249252139607ffd73507b5a69a3d6cc4677ae5455
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation HubsSidebarEnabled

## Show Hubs Sidebar

## Supported versions

- Windows: ≥ 99
- macOS: ≥ 99
- Android: Not supported
- iOS: Not supported

## Description

The Sidebar is a launcher bar located on the right side of Microsoft Edge.

If you enable this policy, the Sidebar is always visible.

If you disable this policy, the Sidebar is never shown.

If you don't configure this policy, the Sidebar's visibility follows the user's Microsoft Edge settings.

As of Microsoft Edge version 141, the [Microsoft365CopilotChatIconEnabled](microsoft365copilotchaticonenabled) policy is the only means of controlling the display of Copilot in the toolbar.

Note: The recommended version of this policy-also known as the "Default Settings (users can override)" policy-is obsolete. This policy has never supported the recommended capability.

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

- GP unique name: HubsSidebarEnabled
- GP name: Show Hubs Sidebar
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
- Value name: HubsSidebarEnabled
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: HubsSidebarEnabled
- Example value:

```xml
<true/>
```
