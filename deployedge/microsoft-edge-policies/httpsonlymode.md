---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/httpsonlymode
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "f8ldPs7yKOZ/ZsjIaPJrrddaPSI="
last_modified: Fri, 04 Dec 2026 02:35:45 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/httpsonlymode
sha256: de68a23115debf2fdb84e1e1c2e19dbc74fcf0bb2239d1983e40b72bf1ab11bb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation HttpsOnlyMode

## Allow HTTPS-Only Mode to be enabled

## Supported versions

- Windows: ≥ 140
- macOS: ≥ 140
- Android: ≥ 139
- iOS: Not supported

## Description

This policy controls whether users can enable HTTPS-Only Mode (Always Use Secure Connections) in Settings. HTTPS-Only Mode attempts to upgrade all navigation to HTTPS.

If this setting isn't set or is set to Allowed, users are able to enable HTTPS-Only Mode. If this setting is set to Disallowed, HTTPS-Only Mode will be disabled. If this setting is set to Force Enabled, HTTPS-Only Mode is enabled in Strict mode. If this setting is set to Force Balance Enabled, HTTPS-Only Mode is enabled in Balanced mode.

The settings Force Enabled and Force Enabled can be recommended to users. HTTPS-Only Mode will be set to Strict or Balanced initially, but users are allowed to change it.

If you set this policy to a value that isn't supported by the version of Microsoft Edge that receives the policy, Microsoft Edge defaults to the Allowed setting.

The separate HttpAllowlist policy can be used to exempt specific hostnames or hostname patterns from being upgraded to HTTPS by this feature.

Policy options mapping:

- allowed (allowed) = Don't restrict users' HTTPS-Only Mode setting
- disallowed (disallowed) = Disable HTTPS-Only Mode
- force\_enabled (force\_enabled) = Force enable HTTPS-Only Mode in Strict mode
- force\_balanced\_enabled (force\_balanced\_enabled) = Force enable HTTPS-Only Mode in Balanced Mode

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- allowed = Don't restrict users' HTTPS-Only Mode setting
- disallowed = Disable HTTPS-Only Mode
- force\_enabled = Force enable HTTPS-Only Mode in Strict mode
- force\_balanced\_enabled = Force enable HTTPS-Only Mode in Balanced Mode

## Supported features

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- String

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: HttpsOnlyMode
- GP name: Allow HTTPS-Only Mode to be enabled
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)
- GP ADMX file name: MSEdge.admx

#### Example value

```
Disable HTTPS-Only Mode
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: HttpsOnlyMode
- Value type: REG\_SZ

#### Example registry value

```
disallowed
```

## Mac information and settings

- Preference Key name: HttpsOnlyMode
- Example value:

```xml
<string>disallowed</string>
```

## Android information and settings

- Preference Key name: HttpsOnlyMode
- Example value:

```
disallowed
```
