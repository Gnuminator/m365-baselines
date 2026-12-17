---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultgeolocationsetting
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "/mXoRHNjB9oQRjJvmaPYsyjo7BY="
last_modified: Sat, 05 Dec 2026 20:14:47 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultgeolocationsetting
sha256: 1a31ab0bd2fcc858dceca4f125f1a48287af6901f0736e279266bce1e86884ad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DefaultGeolocationSetting

## Default geolocation setting

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 138
- iOS: Not supported

## Description

Set whether websites can track users' physical locations. You can allow tracking by default ('AllowGeolocation'), deny it by default ('BlockGeolocation'), or ask the user each time a website requests their location ('AskGeolocation').

If you don't configure this policy, 'AskGeolocation' is used and the user can change it.

Policy options mapping:

- AllowGeolocation (1) = Allow sites to track users' physical location
- BlockGeolocation (2) = Don't allow any site to track users' physical location
- AskGeolocation (3) = Ask whenever a site wants to track users' physical location

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- AllowGeolocation (1) = Allow sites to track users' physical location
- BlockGeolocation (2) = Don't allow any site to track users' physical location
- AskGeolocation (3) = Ask whenever a site wants to track users' physical location

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: Yes

## Data type

- Integer

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: DefaultGeolocationSetting
- GP name: Default geolocation setting
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Content settings
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Allow sites to track users' physical location
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: DefaultGeolocationSetting
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: DefaultGeolocationSetting
- Example value:

```xml
<integer>1</integer>
```

## Android information and settings

- Preference Key name: DefaultGeolocationSetting
- Example value:

```
1
```
