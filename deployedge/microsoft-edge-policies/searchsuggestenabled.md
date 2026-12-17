---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchsuggestenabled
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "U4mXWIZnrIZ+U+IvaPLQ3HB/6rs="
last_modified: Sat, 05 Dec 2026 18:28:23 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/searchsuggestenabled
sha256: b7f4ff7a0b35e2a6a7f0f50798901abcc0d336a3dc0503f943fd9e7cfcae3c8b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation SearchSuggestEnabled

## Enable search suggestions

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 140
- iOS: ≥ 84

## Description

Enables web search suggestions in Microsoft Edge's Address Bar and Auto-Suggest List and prevents users from changing this policy.

If you enable this policy, web search suggestions are used.

If you disable this policy, web search suggestions are never used, however local history and local favorites suggestions still appear. If you disable this policy, neither the typed characters, nor the URLs visited will be included in telemetry to Microsoft.

If this policy is left not set, search suggestions are enabled but the user can change that.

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

- GP unique name: SearchSuggestEnabled
- GP name: Enable search suggestions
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
- Value name: SearchSuggestEnabled
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: SearchSuggestEnabled
- Example value:

```xml
<true/>
```

## Android information and settings

- Preference Key name: SearchSuggestEnabled
- Example value:

```
true
```

## iOS information and settings

- Preference Key name: SearchSuggestEnabled
- Example value:

```xml
<true/>
```
