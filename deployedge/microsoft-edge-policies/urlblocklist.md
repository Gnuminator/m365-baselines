---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/urlblocklist
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "KxcnqaU38SxrztnR5rckMcLatS0="
last_modified: Fri, 04 Dec 2026 06:29:50 GMT
learn_updated_at: 2026-10-01T23:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/urlblocklist
sha256: 9fc900e6925826f89b6fa43b1105f0e802f243b9fb5b5e37b84d695f07bff57d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation URLBlocklist

## Block access to a list of URLs

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 30
- iOS: ≥ 85

## Description

Defines a list of sites, based on URL patterns, that are blocked (your users can't load them).

Format the URL pattern according to https://go.microsoft.com/fwlink/?linkid=2095322.

You can define exceptions in the [URLAllowlist](urlallowlist) policy. These policies are limited to 1000 entries; subsequent entries are ignored.

Blocking internal 'edge://\*' and 'chrome-untrusted://\*' URLs isn't recommended - this may lead to unexpected errors.

This policy doesn't prevent the page from updating dynamically through JavaScript. For example, if you block 'contoso.com/abc', users can visit 'contoso.com' and select on a link to visit 'contoso.com/abc', as long as the page doesn't refresh.

If you don't configure this policy, no URLs are blocked.

This policy doesn't work as expected with file://\* wildcards.

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- List of strings

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: URLBlocklist
- GP name: Block access to a list of URLs
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
contoso.com
```

```
https://ssl.server.com
```

```
hosting.com/bad_path
```

```
https://server:8080/path
```

```
.exact.hostname.com
```

```
custom_scheme:*
```

```
*
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\URLBlocklist
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\URLBlocklist\1 =

```
contoso.com
```

SOFTWARE\Policies\Microsoft\Edge\URLBlocklist\2 =

```
https://ssl.server.com
```

SOFTWARE\Policies\Microsoft\Edge\URLBlocklist\3 =

```
hosting.com/bad_path
```

SOFTWARE\Policies\Microsoft\Edge\URLBlocklist\4 =

```
https://server:8080/path
```

SOFTWARE\Policies\Microsoft\Edge\URLBlocklist\5 =

```
.exact.hostname.com
```

SOFTWARE\Policies\Microsoft\Edge\URLBlocklist\6 =

```
custom_scheme:*
```

SOFTWARE\Policies\Microsoft\Edge\URLBlocklist\7 =

```
*
```

## Mac information and settings

- Preference Key name: URLBlocklist
- Example value:

```xml
<array>
  <string>contoso.com</string>
  <string>https://ssl.server.com</string>
  <string>hosting.com/bad_path</string>
  <string>https://server:8080/path</string>
  <string>.exact.hostname.com</string>
  <string>custom_scheme:*</string>
  <string>*</string>
</array>
```

## Android information and settings

- Preference Key name: URLBlocklist
- Example value:

```
["contoso.com", "https://ssl.server.com", "hosting.com/bad_path", "https://server:8080/path", ".exact.hostname.com", "custom_scheme:*", "*"]
```

## iOS information and settings

- Preference Key name: URLBlocklist
- Example value:

```xml
<array>
  <string>contoso.com</string>
  <string>https://ssl.server.com</string>
  <string>hosting.com/bad_path</string>
  <string>https://server:8080/path</string>
  <string>.exact.hostname.com</string>
  <string>custom_scheme:*</string>
  <string>*</string>
</array>
```
