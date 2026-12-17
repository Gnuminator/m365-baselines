---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/showmicrosoftrewards
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "1zx/H93d2PmSjM2AT1fEUKe7GhU="
last_modified: Sat, 05 Dec 2026 08:58:14 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/showmicrosoftrewards
sha256: c7377819cf8ca10e61b3662c6f5156b6f880f911c63fb6ead458904bb82f59a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ShowMicrosoftRewards

## Show Microsoft Rewards experiences

## Supported versions

- Windows: ≥ 88
- macOS: ≥ 88
- Android: Not supported
- iOS: Not supported

## Description

Show Microsoft Rewards experience and notifications. If you enable this policy:

- Microsoft account users (excludes Azure AD accounts) in search, new tab page, and earn markets see the Microsoft Rewards experience in their Microsoft Edge user profile.
- The setting to enable Microsoft Rewards in Microsoft Edge settings is enabled and toggled on.

If you disable this policy:

- Microsoft account users (excludes Azure AD accounts) in search, new tab page, and earn markets won't see the Microsoft Rewards experience in their Microsoft Edge user profile.
- The setting to enable Microsoft Rewards in Microsoft Edge settings is disabled and toggled off.

If you don't configure this policy:

- Microsoft account users (excludes Azure AD accounts) in search, new tab page, and earn markets see the Microsoft Rewards experience in their Microsoft Edge user profile.
- The setting to enable Microsoft Rewards in Microsoft Edge settings is enabled and toggled on.

## Supported features

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: No - Requires browser restart
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Boolean

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: ShowMicrosoftRewards
- GP name: Show Microsoft Rewards experiences
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)
- GP ADMX file name: MSEdge.admx

#### Example value

```
Disabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: ShowMicrosoftRewards
- Value type: REG\_DWORD

#### Example registry value

```
0x00000000
```

## Mac information and settings

- Preference Key name: ShowMicrosoftRewards
- Example value:

```xml
<false/>
```
