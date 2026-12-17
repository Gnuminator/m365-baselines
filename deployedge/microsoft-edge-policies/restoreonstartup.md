---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/restoreonstartup
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "hDRdDy3zww+KMTzQ4UNyvY/yx6w="
last_modified: Fri, 04 Dec 2026 06:46:03 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/restoreonstartup
sha256: 1a9d5accc41d0f2197187d28be95444eb3bbdce8d23b1379f7de1101cf826f8f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation RestoreOnStartup

## Action to take on Microsoft Edge startup

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Specify how Microsoft Edge behaves when it starts.

If you want a new tab to always open on startup, choose 'RestoreOnStartupIsNewTabPage'.

If you want to reopen URLs that were open the last time Microsoft Edge closed, choose 'RestoreOnStartupIsLastSession'. The browsing session is restored as it was. This option disables some settings that rely on sessions or that perform actions on exit (such as Clear browsing data on exit or session-only cookies).

If you want to open a specific set of URLs, choose 'RestoreOnStartupIsURLs'.

Starting in Microsoft Edge version 125, if you want to reopen URLs that were open the last time Microsoft Edge closed and open a specific set of URLs, choose 'RestoreOnStartupIsLastSessionAndURLs'.

Disabling this setting is the same as leaving it not configured. Users can change it in Microsoft Edge.

This policy is only available on Windows instances that are joined to a Microsoft Active Directory domain, joined to Microsoft Azure Active Directory, or instances that enrolled for device management. On macOS, this policy is only available on instances that are managed via MDM or joined to a domain via MCX.

Policy options mapping:

- RestoreOnStartupIsNewTabPage (5) = Open a new tab
- RestoreOnStartupIsLastSession (1) = Restore the last session
- RestoreOnStartupIsURLs (4) = Open a list of URLs
- RestoreOnStartupIsLastSessionAndURLs (6) = Open a list of URLs and restore the last session

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- RestoreOnStartupIsNewTabPage (5) = Open a new tab
- RestoreOnStartupIsLastSession (1) = Restore the last session
- RestoreOnStartupIsURLs (4) = Open a list of URLs
- RestoreOnStartupIsLastSessionAndURLs (6) = Open a list of URLs and restore the last session
    - Windows: ≥ 125
    - macOS: ≥ 125
    - Android: Not supported
    - iOS: Not supported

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

- GP unique name: RestoreOnStartup
- GP name: Action to take on Microsoft Edge startup
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Startup, home page and new tab page
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)/Startup, home page and new tab page
- GP ADMX file name: MSEdge.admx

#### Example value

```
Open a list of URLs
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: RestoreOnStartup
- Value type: REG\_DWORD

#### Example registry value

```
0x00000004
```

## Mac information and settings

- Preference Key name: RestoreOnStartup
- Example value:

```xml
<integer>4</integer>
```
