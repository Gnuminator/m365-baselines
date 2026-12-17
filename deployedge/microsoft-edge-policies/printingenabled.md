---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/printingenabled
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "RFt02L0g6dG9irRxXcqYwmilK6s="
last_modified: Sat, 05 Dec 2026 02:54:56 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/printingenabled
sha256: 3985c39d35a65b44c5d9ca3f80d84e5448ec3a09d6ccec70487c0b35f8178b7a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation PrintingEnabled

## Enable printing

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 39
- iOS: ≥ 138

## Description

Enables printing in Microsoft Edge and prevents users from changing this setting.

If you enable this policy or don't configure it, users can print.

If you disable this policy, users can't print from Microsoft Edge. Printing is disabled in the wrench menu, extensions, JavaScript applications, and so on. Users can still print from plug-ins that bypass Microsoft Edge while printing. For example, certain Adobe Flash applications have the print option in their context menu, which isn't covered by this policy.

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

- GP unique name: PrintingEnabled
- GP name: Enable printing
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Printing
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Enabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: PrintingEnabled
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: PrintingEnabled
- Example value:

```xml
<true/>
```

## Android information and settings

- Preference Key name: PrintingEnabled
- Example value:

```
true
```

## iOS information and settings

- Preference Key name: PrintingEnabled
- Example value:

```xml
<true/>
```
