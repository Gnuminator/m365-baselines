---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-multitasking
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hhTK1ZxwKVo3FaxJFh/CkBGkoro="
last_modified: Fri, 04 Dec 2026 05:48:37 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-multitasking
sha256: 158c845923e477f530506602180e28c35e2937d9982129394ae861d0a9bf94a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Multitasking Policy CSP

## BrowserAltTabBlowout

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/Multitasking/BrowserAltTabBlowout
```

This setting controls the inclusion of app tabs into Alt+Tab.

This can be set to show the most recent 3, 5 or 20 tabs, or no tabs from apps.

If this is set to show "Open windows only", the whole feature will be disabled.

Warning

This policy is currently in preview mode only. It may be used for testing purposes, but shouldn't be used in a production environment at this time.

Enabling this policy restricts the number of Microsoft Edge tabs that are allowed to appear in the Alt+Tab switcher. Alt+Tab can be configured to show all open Microsoft Edge tabs, only the five most recent tabs, only the three most recent tabs, or no tabs. Setting the policy to no tabs configures the Alt+Tab switcher to show app windows only, which is the classic Alt+Tab behavior.

This policy only applies to the Alt+Tab switcher. When the policy isn't enabled, the feature respects the user's setting in the Settings app.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 1 (Default) | Open windows and all tabs in Microsoft Edge. |
| 2 | Open windows and 5 most recent tabs in Microsoft Edge. |
| 3 | Open windows and 3 most recent tabs in Microsoft Edge. |
| 4 | Open windows only. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | BrowserAltTabBlowout |
| Friendly Name | Configure the inclusion of app tabs into Alt-Tab |
| Element Name | Pressing Alt + Tab shows. |
| Location | User Configuration |
| Path | Windows Components &gt; Multitasking |
| Registry Key Name | Software\Policies\Microsoft\Windows\Explorer |
| ADMX File Name | Multitasking.admx |
