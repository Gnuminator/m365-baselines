---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/autofillcreditcardenabled
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "qP7+cz/LOEYiWECYmhviMNSAywM="
last_modified: Fri, 04 Dec 2026 22:01:26 GMT
learn_updated_at: 2026-10-01T23:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/autofillcreditcardenabled
sha256: 04d67ee19ef59b4b61ca139035f9b69d9c81b17f8f5e4578c0432f3d8dea77ff
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation AutofillCreditCardEnabled

## Enable AutoFill for payment instruments (deprecated)

>
> DEPRECATED: This policy is deprecated. It is currently supported but will become obsolete in a future release.

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 63
- iOS: ≥ 145

## Description

This policy is deprecated. Use the [AutofillSettings](autofillsettings) policy instead. To keep the current behavior of disabling AutoFill for payment instruments, configure [AutofillSettings](autofillsettings) with "url\_pattern" set to "\*" and "blocked\_types" set to ["payments"].

Enables Microsoft Edge's AutoFill feature and lets users auto complete payment instruments like credit or debit cards in web forms using previously stored information. Includes suggesting new payment instruments like Buy Now Pay Later (BNPL) in web forms and Express Checkout.

If you enable this policy or don't configure it, users can control AutoFill for payment instruments.

If you disable this policy, AutoFill never suggests, fills, or recommends new payment Instruments. Additionally, it won't save any payment instrument information that users submit while browsing the web.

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

- GP unique name: AutofillCreditCardEnabled
- GP name: Enable AutoFill for payment instruments (deprecated)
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
- Value name: AutofillCreditCardEnabled
- Value type: REG\_DWORD

#### Example registry value

```
0x00000000
```

## Mac information and settings

- Preference Key name: AutofillCreditCardEnabled
- Example value:

```xml
<false/>
```

## Android information and settings

- Preference Key name: AutofillCreditCardEnabled
- Example value:

```
false
```

## iOS information and settings

- Preference Key name: AutofillCreditCardEnabled
- Example value:

```xml
<false/>
```
