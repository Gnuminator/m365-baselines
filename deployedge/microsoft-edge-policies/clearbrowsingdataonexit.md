---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "AxdfzANl1MCvYBY6bi2RpLeqbTQ="
last_modified: Fri, 04 Dec 2026 04:10:25 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/clearbrowsingdataonexit
sha256: 43da366cc9508562e93aac2785ffea10bcb42d3376e264d9100a6df2c4e8b3de
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ClearBrowsingDataOnExit

## Clear browsing data when Microsoft Edge closes

## Supported versions

- Windows: ≥ 78
- macOS: ≥ 78
- Android: Not supported
- iOS: Not supported

## Description

Microsoft Edge doesn't clear the browsing data by default when it closes. Browsing data includes information entered in forms, passwords, and even the websites visited.

If you enable this policy, all browsing data is deleted each time Microsoft Edge closes. Note that if you enable this policy, it takes precedence over how you configured [DefaultCookiesSetting](defaultcookiessetting)

If you disable or don't configure this policy, users can configure the Clear browsing data option in Settings.

If you enable this policy, don't configure the [AllowDeletingBrowserHistory](allowdeletingbrowserhistory) or the [ClearCachedImagesAndFilesOnExit](clearcachedimagesandfilesonexit) policy, because they all deal with deleting browsing data. If you configure the preceding policies and this policy, all browsing data is deleted when Microsoft Edge closes, regardless of how you configured [AllowDeletingBrowserHistory](allowdeletingbrowserhistory) or [ClearCachedImagesAndFilesOnExit](clearcachedimagesandfilesonexit).

To exclude cookies from being deleted on exit, configure the [SaveCookiesOnExit](savecookiesonexit) policy. To exclude passwords from being deleted on exit, configure the [PasswordDeleteOnBrowserCloseEnabled](passworddeleteonbrowsercloseenabled) policy.

## Supported features

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: No - Requires browser restart
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: Yes

## Data type

- Boolean

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: ClearBrowsingDataOnExit
- GP name: Clear browsing data when Microsoft Edge closes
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
- Value name: ClearBrowsingDataOnExit
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: ClearBrowsingDataOnExit
- Example value:

```xml
<true/>
```
