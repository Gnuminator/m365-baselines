---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowbrowsingwithcopilot
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "Jp3FkjxgHnFT5HZgp3zucf2n0/A="
last_modified: Fri, 04 Dec 2026 02:51:28 GMT
learn_updated_at: 2026-11-19T22:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/allowbrowsingwithcopilot
sha256: c758d302aceceeea15b2a313919645bc548a157a10fb8e2cdcb1e8c25edd3df7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation AllowBrowsingWithCopilot

## Controls the availability of browsing with Copilot in Microsoft Edge. (obsolete)

>
> OBSOLETE: This policy is obsolete and doesn't work after Microsoft Edge version 158.

## Supported versions

- Windows: 148-158
- macOS: 148-158
- Android: Not supported
- iOS: Not supported

## Description

Starting in Microsoft Edge version 159, this policy is obsolete.

When browsing with Copilot is enabled, users can explicitly invoke it for a query. It isn't invoked automatically.

Browsing with Copilot is available only on domains specified in the [BrowsingWithCopilotAllowList](browsingwithcopilotallowlist) policy and is blocked on domains specified in the [BrowsingWithCopilotBlockList](browsingwithcopilotblocklist) policy. If no domains are configured in the allow list, browsing with Copilot is effectively disabled.

This feature is available only to users with an active Microsoft 365 Copilot subscription.

For more information about configuring browsing with Copilot, see https://go.microsoft.com/fwlink/?LinkId=2341535.

If you enable this policy, browsing with Copilot is turned on for all users who receive the policy, and users can't turn it off.

If you disable this policy, browsing with Copilot is turned off for all users who receive the policy, and users can't turn it on.

If you don't configure this policy, browsing with Copilot is off by default, and users can turn it on.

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

- GP unique name: AllowBrowsingWithCopilot
- GP name: Controls the availability of browsing with Copilot in Microsoft Edge. (obsolete)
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
- Value name: AllowBrowsingWithCopilot
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: AllowBrowsingWithCopilot
- Example value:

```xml
<true/>
```
