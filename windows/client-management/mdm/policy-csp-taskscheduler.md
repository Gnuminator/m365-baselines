---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-taskscheduler
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "n17hEwsm3vqnQ8OBvfdUygFjzJU="
last_modified: Fri, 04 Dec 2026 05:48:55 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-taskscheduler
sha256: 15605590519936348be689e80faa686f3d69f982e9f12d40cd07fe18afecfaea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# TaskScheduler Policy CSP

## EnableXboxGameSaveTask

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/TaskScheduler/EnableXboxGameSaveTask
```

This setting determines whether the specific task is enabled (1) or disabled (0).

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Disabled. |
| 1 | Enabled. |
