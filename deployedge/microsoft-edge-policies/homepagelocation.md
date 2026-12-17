---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/homepagelocation
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "erp6c9Z3zwvxmS/63po2jj5LzIs="
last_modified: Fri, 04 Dec 2026 15:24:03 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/homepagelocation
sha256: e1934b11e3f080329655e691e119b479e1b0f51ddb9e393a5bcbbdce47c4a5d3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation HomepageLocation

## Configure the home page URL

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 81
- iOS: Not supported

## Description

Configures the default home page URL in Microsoft Edge.

The home page is the page opened by the Home button. [RestoreOnStartup](restoreonstartup) policies control the pages that open on startup.

You can either set a URL here or set the home page to open the new tab page 'edge://newtab'. By default, the Home button opens the new tab page (as configured by the user or with the policy [NewTabPageLocation](newtabpagelocation)), and the user is able to choose between the URL configured by this policy and the new tab page.

If you enable this policy, users can't change their home page URL, but they can choose the behavior for the Home button to open either the set URL or the new tab page. If you wish to enforce the usage of the set URL, you must also configure [HomepageIsNewTabPage](homepageisnewtabpage)=Disabled.

If you disable or don't configure this policy, users can choose their own home page, as long as the [HomepageIsNewTabPage](homepageisnewtabpage) policy isn't enabled.

This policy is available only on Windows instances that are joined to a Microsoft Active Directory domain, joined to Microsoft Azure Active Directory, or instances that enrolled for device management. On macOS, this policy is available only on instances that are managed via MDM or joined to a domain via MCX.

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

- GP unique name: HomepageLocation
- GP name: Configure the home page URL
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Startup, home page and new tab page
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)/Startup, home page and new tab page
- GP ADMX file name: MSEdge.admx

#### Example value

```
https://www.contoso.com
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: HomepageLocation
- Value type: REG\_SZ

#### Example registry value

```
https://www.contoso.com
```

## Mac information and settings

- Preference Key name: HomepageLocation
- Example value:

```xml
<string>https://www.contoso.com</string>
```

## Android information and settings

- Preference Key name: HomepageLocation
- Example value:

```
https://www.contoso.com
```
