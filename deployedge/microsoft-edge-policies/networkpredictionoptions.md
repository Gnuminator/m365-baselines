---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/networkpredictionoptions
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "uCg0F7uZoov09cx8Kr58+426alc="
last_modified: Wed, 16 Dec 2026 19:19:46 GMT
learn_updated_at: 2026-12-16T18:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/networkpredictionoptions
sha256: a32fa05c96aa2125d666b8a37570a89c7fadb395f20f16a3d5a92f4b1eea9886
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation NetworkPredictionOptions

## Enable network prediction

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 38
- iOS: ≥ 161

## Description

Enables network prediction and prevents users from changing this setting.

This controls DNS prefetching, TCP and SSL preconnection, and prerendering of web pages.

If you don't configure this policy, network prediction is enabled but the user can change it.

On iOS, this policy controls webpage preloading in Microsoft Edge, and setting it to 1 restricts webpage preloading to Wi-Fi connections. Leaving it unset defaults webpage preloading to disabled, and the user can change it.

Policy options mapping:

- NetworkPredictionAlways (0) = Predict network actions on any network connection
- NetworkPredictionWifiOnly (1) = On iOS, setting value 1 restricts webpage preloading to Wi-Fi connections. On other platforms, this value is not supported and is treated as if 'Predict network actions on any network connection' (0) was set
- NetworkPredictionNever (2) = Don't predict network actions on any network connection

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- NetworkPredictionAlways (0) = Predict network actions on any network connection
- NetworkPredictionWifiOnly (1) = On iOS, setting value 1 restricts webpage preloading to Wi-Fi connections. On other platforms, this value is not supported and is treated as if 'Predict network actions on any network connection' (0) was set
- NetworkPredictionNever (2) = Don't predict network actions on any network connection

## Supported features

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Integer

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: NetworkPredictionOptions
- GP name: Enable network prediction
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)
- GP ADMX file name: MSEdge.admx

#### Example value

```
Don't predict network actions on any network connection
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: NetworkPredictionOptions
- Value type: REG\_DWORD

#### Example registry value

```
0x00000002
```

## Mac information and settings

- Preference Key name: NetworkPredictionOptions
- Example value:

```xml
<integer>2</integer>
```

## Android information and settings

- Preference Key name: NetworkPredictionOptions
- Example value:

```
2
```

## iOS information and settings

- Preference Key name: NetworkPredictionOptions
- Example value:

```xml
<integer>2</integer>
```
