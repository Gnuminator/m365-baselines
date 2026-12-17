---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallsources
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "r7NSF86Gxcd6orHYOq96gJyi9G8="
last_modified: Fri, 04 Dec 2026 10:32:23 GMT
learn_updated_at: 2026-10-01T23:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/extensioninstallsources
sha256: f2fd7de98f1d28dbbd380185bb79296a33ea93416509e1657e95b572990b0478
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ExtensionInstallSources

## Configure extension and user script install sources

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Define URLs that can install extensions and themes.

Define URLs that can install extensions and themes directly without having to drag and drop the packages to the edge://extensions page.

Each item in this list is an extension-style match pattern (see https://go.microsoft.com/fwlink/?linkid=2095039). Users can easily install items from any URL that matches an item in this list. Both the location of the \*.crx file and the page where the download is started from (in other words, the referrer) must be allowed by these patterns. Don't host the files at a location that requires authentication.

The [ExtensionInstallBlocklist](extensioninstallblocklist) policy takes precedence over this policy. Any extensions that's on the blocklist won't be installed, even if it comes from a site on this list.

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: Yes

## Data type

- List of strings

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: ExtensionInstallSources
- GP name: Configure extension and user script install sources
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Extensions
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
https://corp.contoso.com/*
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallSources
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallSources\1 =

```
https://corp.contoso.com/*
```

## Mac information and settings

- Preference Key name: ExtensionInstallSources
- Example value:

```xml
<array>
  <string>https://corp.contoso.com/*</string>
</array>
```
