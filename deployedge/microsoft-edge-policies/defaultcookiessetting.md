---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultcookiessetting
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "V+Aar4kJnBlCWYwNodorjmGj2PY="
last_modified: Fri, 04 Dec 2026 04:10:28 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultcookiessetting
sha256: 95390609656209bb29567efdc6bc0854e9e83115e557f17ac5352dd02993fc4e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DefaultCookiesSetting

## Configure cookies

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 30
- iOS: Not supported

## Description

Control whether websites can create cookies on the user's device. This policy is all or nothing - you can let all websites create cookies, or no websites create cookies. You can't use this policy to enable cookies from specific websites.

Set the policy to 'SessionOnly' to clear cookies when the session closes.

If you don't configure this policy, the default 'AllowCookies' is used, and users can change this setting in Microsoft Edge Settings. (If you don't want users to be able to change this setting, set the policy.)

Policy options mapping:

- AllowCookies (1) = Let all sites create cookies
- BlockCookies (2) = Don't let any site create cookies
- SessionOnly (4) = Keep cookies for the duration of the session, except ones listed in [SaveCookiesOnExit](savecookiesonexit)

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- AllowCookies (1) = Let all sites create cookies
- BlockCookies (2) = Don't let any site create cookies
- SessionOnly (4) = Keep cookies for the duration of the session, except ones listed in "SaveCookiesOnExit"

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: Yes

## Data type

- Integer

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: DefaultCookiesSetting
- GP name: Configure cookies
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Content settings
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Let all sites create cookies
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: DefaultCookiesSetting
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: DefaultCookiesSetting
- Example value:

```xml
<integer>1</integer>
```

## Android information and settings

- Preference Key name: DefaultCookiesSetting
- Example value:

```
1
```
