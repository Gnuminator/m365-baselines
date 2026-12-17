---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagelocation
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "rHtIEG591gH5zovZAzrX0MSWQKk="
last_modified: Fri, 04 Dec 2026 07:15:33 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/newtabpagelocation
sha256: 1312d829beecb74a70b964a17f8475363717c72ead960fde94f742955abbd862
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation NewTabPageLocation

## Configure the new tab page URL

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 142
- iOS: ≥ 142

## Description

Configures the default URL for the new tab page.

The recommended version of this policy doesn't currently work and functions exactly like the mandatory version.

This policy determines the page that opens when new tabs are created (including when new windows are opened). It also affects the startup page if this page opens to the new tab page.

This policy doesn't determine which page opens on startup; that factor is controlled by the [RestoreOnStartup](restoreonstartup) policy. It also doesn't affect the home page if this home page opens to the new tab page.

If you don't configure this policy, the default new tab page is used.

If you configure this policy *and* the [NewTabPageSetFeedType](newtabpagesetfeedtype) policy, this policy takes precedence.

If a blank tab is preferred, "about:blank" is the correct URL to use, not "about://blank".

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, joined to Microsoft Azure Active Directory, or joined to instances that enrolled for device management. On macOS, this policy is available only on instances that are managed via MDM or joined to a domain via MCX.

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

- GP unique name: NewTabPageLocation
- GP name: Configure the new tab page URL
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Startup, home page and new tab page
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)/Startup, home page and new tab page
- GP ADMX file name: MSEdge.admx

#### Example value

```
https://www.fabrikam.com
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: NewTabPageLocation
- Value type: REG\_SZ

#### Example registry value

```
https://www.fabrikam.com
```

## Mac information and settings

- Preference Key name: NewTabPageLocation
- Example value:

```xml
<string>https://www.fabrikam.com</string>
```

## Android information and settings

- Preference Key name: NewTabPageLocation
- Example value:

```
https://www.fabrikam.com
```

## iOS information and settings

- Preference Key name: NewTabPageLocation
- Example value:

```xml
<string>https://www.fabrikam.com</string>
```
