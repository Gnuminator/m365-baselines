---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/autofilladdressenabled
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "k8m4q7qyvx9NyU+TL9bEq1Tuoh4="
last_modified: Fri, 04 Dec 2026 22:01:25 GMT
learn_updated_at: 2026-10-01T23:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/autofilladdressenabled
sha256: 8384c13e589b626e36c2fe55f30c61f9eeee16eea01834d4a93c0ef47fc67d90
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation AutofillAddressEnabled

## Enable AutoFill for addresses (deprecated)

>
> DEPRECATED: This policy is deprecated. It is currently supported but will become obsolete in a future release.

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 69
- iOS: ≥ 145

## Description

This policy is deprecated. Use the [AutofillSettings](autofillsettings) policy instead. To keep the current behavior of disabling AutoFill for addresses, configure [AutofillSettings](autofillsettings) with "url\_pattern" set to "\*" and "blocked\_types" set to ["contact\_info", "identity\_docs", "travel"].

Enables the AutoFill feature and allows users to autocomplete address information in web forms through previously stored information.

If you have enabled or not configured this policy, users manage AutoFill for addresses in Microsoft Edge settings. AutoFill allows users to complete address fields in web forms using previously saved information.

If you have disabled this policy, Microsoft Edge doesn't suggest, fill in, or save address information. AutoFill is also disabled for all web forms except payment and password fields, and previously saved addresses aren't available.

If you disable this policy, then [EdgeAutofillMlEnabled](edgeautofillmlenabled) is turned off.

If you disable this policy, all activities for all web forms are stopped, except payment and password forms. No further entries are saved, and Microsoft Edge doesn't suggest or AutoFill any previous entries.

## Supported features

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Boolean

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: AutofillAddressEnabled
- GP name: Enable AutoFill for addresses (deprecated)
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)
- GP ADMX file name: MSEdge.admx

#### Example value

```
Disabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: AutofillAddressEnabled
- Value type: REG\_DWORD

#### Example registry value

```
0x00000000
```

## Mac information and settings

- Preference Key name: AutofillAddressEnabled
- Example value:

```xml
<false/>
```

## Android information and settings

- Preference Key name: AutofillAddressEnabled
- Example value:

```
false
```

## iOS information and settings

- Preference Key name: AutofillAddressEnabled
- Example value:

```xml
<false/>
```
