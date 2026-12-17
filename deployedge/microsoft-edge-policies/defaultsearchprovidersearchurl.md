---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultsearchprovidersearchurl
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "IEi+aawDXS1TSvWN1bHXguXhW4c="
last_modified: Fri, 04 Dec 2026 04:49:16 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultsearchprovidersearchurl
sha256: 3dc5d54178d7535a6b1b697102e5b6393dcdab013a78785c8306e718d957d1a0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DefaultSearchProviderSearchURL

## Default search provider search URL

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 30
- iOS: ≥ 84

## Description

Specifies the URL of the search engine used for a default search. The URL contains the string '{searchTerms}', which is replaced at query time by the terms the user is searching for.

Specify Bing's search URL as:

'{bing:baseURL}search?q={searchTerms}'.

Specify Google's search URL as: '{google:baseURL}search?q={searchTerms}&{google:RLZ}{google:originalQueryForSuggestion}{google:assistedQueryStats}{google:searchFieldtrialParameter}{google:searchClient}{google:sourceId}ie={inputEncoding}'.

This policy is required when you enable the [DefaultSearchProviderEnabled](defaultsearchproviderenabled) policy; if you don't enable the latter policy, this policy is ignored.

Starting in Microsoft Edge 84, you can set this policy as a recommended policy. If the user has already set a default search provider, the default search provider configured by this recommended policy won't be added to the list of search providers the user can choose from. If this is the desired behavior, use the [ManagedSearchEngines](managedsearchengines) policy.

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

- GP unique name: DefaultSearchProviderSearchURL
- GP name: Default search provider search URL
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Default search provider
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)/Default search provider
- GP ADMX file name: MSEdge.admx

#### Example value

```
https://search.contoso.com/search?q={searchTerms}
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: DefaultSearchProviderSearchURL
- Value type: REG\_SZ

#### Example registry value

```
https://search.contoso.com/search?q={searchTerms}
```

## Mac information and settings

- Preference Key name: DefaultSearchProviderSearchURL
- Example value:

```xml
<string>https://search.contoso.com/search?q={searchTerms}</string>
```

## Android information and settings

- Preference Key name: DefaultSearchProviderSearchURL
- Example value:

```
https://search.contoso.com/search?q={searchTerms}
```

## iOS information and settings

- Preference Key name: DefaultSearchProviderSearchURL
- Example value:

```xml
<string>https://search.contoso.com/search?q={searchTerms}</string>
```
