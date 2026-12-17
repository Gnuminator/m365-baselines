---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultpopupssetting
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "6etZeQQN5XDz3vx5NYAbmoxuQNc="
last_modified: Fri, 04 Dec 2026 05:47:28 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultpopupssetting
sha256: b62f248e81a43251aae20717e7ec99ab24e57883409e7bf1fb40246176e5df40
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DefaultPopupsSetting

## Default pop-up window setting

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 33
- iOS: ≥ 84

## Description

Set whether websites can show pop-up windows. You can allow them on all websites ('AllowPopups') or block them on all sites ('BlockPopups').

If you don't configure this policy, pop-up windows are blocked by default, and users can change this setting.

Policy options mapping:

- AllowPopups (1) = Allow all sites to show pop-ups
- BlockPopups (2) = Do not allow any site to show popups

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- AllowPopups (1) = Allow all sites to show pop-ups
- BlockPopups (2) = Do not allow any site to show popups

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Integer

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: DefaultPopupsSetting
- GP name: Default pop-up window setting
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Content settings
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Allow all sites to show pop-ups
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: DefaultPopupsSetting
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: DefaultPopupsSetting
- Example value:

```xml
<integer>1</integer>
```

## Android information and settings

- Preference Key name: DefaultPopupsSetting
- Example value:

```
1
```

## iOS information and settings

- Preference Key name: DefaultPopupsSetting
- Example value:

```xml
<integer>1</integer>
```
