---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/promptfordownloadlocation
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "+jDt0bu3HvhHHv3y07Oalon+T7M="
last_modified: Fri, 04 Dec 2026 05:55:47 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/promptfordownloadlocation
sha256: 97747fbeb53e351e7bfc5719410652e9695ca64e0b97348d153a7e5f52016500
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation PromptForDownloadLocation

## Ask where to save downloaded files

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 140
- iOS: Not supported

## Description

Set whether to ask where to save a file before downloading it.

If you enable this policy, the user is asked where to save each file before downloading; if you don't configure it, files are saved automatically to the default location, without asking the user.

If you don't configure this policy, the user can change this setting.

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

- GP unique name: PromptForDownloadLocation
- GP name: Ask where to save downloaded files
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Disabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: PromptForDownloadLocation
- Value type: REG\_DWORD

#### Example registry value

```
0x00000000
```

## Mac information and settings

- Preference Key name: PromptForDownloadLocation
- Example value:

```xml
<false/>
```

## Android information and settings

- Preference Key name: PromptForDownloadLocation
- Example value:

```
false
```
