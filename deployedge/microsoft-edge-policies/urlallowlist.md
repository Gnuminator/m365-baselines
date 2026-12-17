---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/urlallowlist
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "VQKr2ZUoZEA8w5Mj59aIp0TqRb8="
last_modified: Fri, 04 Dec 2026 07:25:14 GMT
learn_updated_at: 2026-10-01T23:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/urlallowlist
sha256: 6a527e2f05ed2fe2a4c987b85c60febc130f28c8cd7afcf73727fbc2ffd8b8ae
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation URLAllowlist

## Define a list of allowed URLs

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 30
- iOS: ≥ 85

## Description

Setting the policy provides access to the listed URLs as exceptions to [URLBlocklist](urlblocklist).

Format the URL pattern according to https://go.microsoft.com/fwlink/?linkid=2095322.

You can use this policy to open exceptions to restrictive blocklists. For example, you can include '\*' in the blocklist to block all requests, and then use this policy to allow access to a limited list of URLs. You can use this policy to open exceptions to certain schemes, subdomains of other domains, ports, or specific paths.

The most specific filter determines if a URL is blocked or allowed. The allowed list takes precedence over the blocked list.

This policy is limited to 1000 entries; subsequent entries are ignored.

This policy also allows the browser to automatically invoke external applications registered as protocol handlers for protocols like "tel:" or "ssh:".

If you don't configure this policy, there are no exceptions to the blocklist in the [URLBlocklist](urlblocklist) policy.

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

- GP unique name: URLAllowlist
- GP name: Define a list of allowed URLs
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
hosting.com/good_path
```

```
https://server:8080/path
```

```
.exact.hostname.com
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\URLAllowlist
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\URLAllowlist\1 =

```
contoso.com
```

SOFTWARE\Policies\Microsoft\Edge\URLAllowlist\2 =

```
https://ssl.server.com
```

SOFTWARE\Policies\Microsoft\Edge\URLAllowlist\3 =

```
hosting.com/good_path
```

SOFTWARE\Policies\Microsoft\Edge\URLAllowlist\4 =

```
https://server:8080/path
```

SOFTWARE\Policies\Microsoft\Edge\URLAllowlist\5 =

```
.exact.hostname.com
```

## Mac information and settings

- Preference Key name: URLAllowlist
- Example value:

```xml
<array>
  <string>contoso.com</string>
  <string>https://ssl.server.com</string>
  <string>hosting.com/good_path</string>
  <string>https://server:8080/path</string>
  <string>.exact.hostname.com</string>
</array>
```

## Android information and settings

- Preference Key name: URLAllowlist
- Example value:

```
["contoso.com", "https://ssl.server.com", "hosting.com/good_path", "https://server:8080/path", ".exact.hostname.com"]
```

## iOS information and settings

- Preference Key name: URLAllowlist
- Example value:

```xml
<array>
  <string>contoso.com</string>
  <string>https://ssl.server.com</string>
  <string>hosting.com/good_path</string>
  <string>https://server:8080/path</string>
  <string>.exact.hostname.com</string>
</array>
```
