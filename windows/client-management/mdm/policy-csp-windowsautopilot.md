---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-windowsautopilot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "raLYDzQ4Jar9rAl89q0BDYmX3co="
last_modified: Fri, 04 Dec 2026 05:49:02 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-windowsautopilot
sha256: 98f2f231a01a89bc5e5831f1e9b0b0c1a15125e31c7de90a1380fa2c5fd59302
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WindowsAutopilot Policy CSP

## EnableAgilityPostEnrollment

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/WindowsAutopilot/EnableAgilityPostEnrollment
```

Specifies whether to check for Windows Autopilot updates after enrollment. Most restricted value is 0.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Not enabled. |
| 1 | Enabled. |
