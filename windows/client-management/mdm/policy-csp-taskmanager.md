---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-taskmanager
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "quBuTgGraWsZ68KZmgJMGoyGTOc="
last_modified: Fri, 04 Dec 2026 02:58:04 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-taskmanager
sha256: 8fbbb4cda5e8d6795b9b3686279b28bfb9e0e48e6445990ca5678f71ba395ce0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# TaskManager Policy CSP

## AllowEndTask

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1809 [10.0.17763] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/TaskManager/AllowEndTask
```

This setting determines whether non-administrators can use Task Manager to end tasks - enabled (1) or disabled (0). Default: enabled.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Disabled. EndTask functionality is blocked in TaskManager. |
| 1 (Default) | Enabled. Users can perform EndTask in TaskManager. |
