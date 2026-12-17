---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/developertoolsavailabilityallowlist
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "M9vGN6glkeOi91PfTNn+HUKW26o="
last_modified: Fri, 04 Dec 2026 08:27:53 GMT
learn_updated_at: 2026-10-07T20:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/developertoolsavailabilityallowlist
sha256: 5c80a5933053f92a36baab8c9b119196da7f0b812da958638f0ce7f58820564f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DeveloperToolsAvailabilityAllowlist

## List of URL patterns where developer tools are allowed

## Supported versions

- Windows: ≥ 148
- macOS: ≥ 148
- Android: ≥ 156
- iOS: Not supported

## Description

This policy controls where developer tools can be used in Microsoft Edge by specifying an allowlist of URL patterns.

Developer tools availability is evaluated for each target being inspected. URL patterns are matched against the target's URL, such as a page, a subframe represented by a separate target, an extension, or a web application. Frames that share a target follow that target's policy result.

If you configure this policy and don't configure the [DeveloperToolsAvailabilityBlocklist](developertoolsavailabilityblocklist) policy, developer tools are available only for targets whose URLs match a pattern in this allowlist. If a target's URL doesn't match, developer tools are blocked for that target. For example, a subframe represented by a separate target can't be inspected if its URL isn't on the allowlist, but an allowlisted main-page target remains inspectable. For information about the URL format, see https://go.microsoft.com/fwlink/?linkid=2095322.

If you configure both this policy and the [DeveloperToolsAvailabilityBlocklist](developertoolsavailabilityblocklist) policy, this allowlist takes precedence. A target whose URL matches this allowlist is allowed even if it also matches the blocklist. A target whose URL matches the blocklist but not this allowlist is blocked. A target whose URL matches neither list is governed by the [DeveloperToolsAvailability](developertoolsavailability) policy.

If you disable or don't configure this policy, developer tools availability is determined by the [DeveloperToolsAvailabilityBlocklist](developertoolsavailabilityblocklist) and [DeveloperToolsAvailability](developertoolsavailability) policies.

This policy applies to developer tools, direct Chrome DevTools Protocol (CDP) connections (for example, using --remote-debugging-port or --remote-debugging-pipe), and CDP connections through the chrome.debugger extension API. The [RemoteDebuggingAllowed](remotedebuggingallowed) policy controls whether remote debugging can start. When remote debugging is allowed, this policy still restricts which targets can be inspected.

Blanket host wildcards (that is, "\*" or "[\*]") aren't allowed. To enable developer tools globally, use the [DeveloperToolsAvailability](developertoolsavailability) policy.

This policy supports up to 1,000 entries.

On Android, this policy controls inspection of targets through remote debugging. It does not enable on-device developer tools.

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

- GP unique name: DeveloperToolsAvailabilityAllowlist
- GP name: List of URL patterns where developer tools are allowed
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
contoso.com/good_path
```

```
https://server.contoso.com:8080/path
```

```
.exact.hostname.com
```

```
file://*
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\DeveloperToolsAvailabilityAllowlist
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\DeveloperToolsAvailabilityAllowlist\1 =

```
contoso.com
```

SOFTWARE\Policies\Microsoft\Edge\DeveloperToolsAvailabilityAllowlist\2 =

```
https://ssl.server.com
```

SOFTWARE\Policies\Microsoft\Edge\DeveloperToolsAvailabilityAllowlist\3 =

```
contoso.com/good_path
```

SOFTWARE\Policies\Microsoft\Edge\DeveloperToolsAvailabilityAllowlist\4 =

```
https://server.contoso.com:8080/path
```

SOFTWARE\Policies\Microsoft\Edge\DeveloperToolsAvailabilityAllowlist\5 =

```
.exact.hostname.com
```

SOFTWARE\Policies\Microsoft\Edge\DeveloperToolsAvailabilityAllowlist\6 =

```
file://*
```

## Mac information and settings

- Preference Key name: DeveloperToolsAvailabilityAllowlist
- Example value:

```xml
<array>
  <string>contoso.com</string>
  <string>https://ssl.server.com</string>
  <string>contoso.com/good_path</string>
  <string>https://server.contoso.com:8080/path</string>
  <string>.exact.hostname.com</string>
  <string>file://*</string>
</array>
```

## Android information and settings

- Preference Key name: DeveloperToolsAvailabilityAllowlist
- Example value:

```
["contoso.com", "https://ssl.server.com", "contoso.com/good_path", "https://server.contoso.com:8080/path", ".exact.hostname.com", "file://*"]
```
