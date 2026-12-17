---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultsearchprovidername
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "VG8+UUOv0cOz3Ml864PnKnH4YTY="
last_modified: Sat, 05 Dec 2026 21:09:47 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultsearchprovidername
sha256: 292918ab96d70f53f6c11dec1715401330fc56fbe359b5eb4b0aae7d4096666d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DefaultSearchProviderName

## Default search provider name

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 30
- iOS: ≥ 84

## Description

Specifies the name of the default search provider.

If you enable this policy, you set the name of the default search provider.

If you don't enable this policy or if you leave it empty, the host name specified by the search URL is used.

'DefaultSearchProviderName' should be set to an organization-approved encrypted search provider that corresponds to the encrypted search provider set in DTBC-0008. This policy is applied only if you enable the [DefaultSearchProviderEnabled](defaultsearchproviderenabled) and [DefaultSearchProviderSearchURL](defaultsearchprovidersearchurl) policies.

Starting in Microsoft Edge version 84, you can set this policy as a recommended policy. If the user set a default search provider, the default search provider configured by this recommended policy isn't be added to the list of search providers the user can choose from. If this is the desired behavior, use the [ManagedSearchEngines](managedsearchengines) policy.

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

- GP unique name: DefaultSearchProviderName
- GP name: Default search provider name
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Default search provider
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)/Default search provider
- GP ADMX file name: MSEdge.admx

#### Example value

```
My Intranet Search
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: DefaultSearchProviderName
- Value type: REG\_SZ

#### Example registry value

```
My Intranet Search
```

## Mac information and settings

- Preference Key name: DefaultSearchProviderName
- Example value:

```xml
<string>My Intranet Search</string>
```

## Android information and settings

- Preference Key name: DefaultSearchProviderName
- Example value:

```
My Intranet Search
```

## iOS information and settings

- Preference Key name: DefaultSearchProviderName
- Example value:

```xml
<string>My Intranet Search</string>
```
