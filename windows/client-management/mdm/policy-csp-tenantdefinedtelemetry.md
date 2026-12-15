---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-tenantdefinedtelemetry
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "J0sxSPsTmLuupjViy+zYBhD9zSQ="
last_modified: Fri, 04 Dec 2026 05:48:55 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-tenantdefinedtelemetry
sha256: 2b7992489ac60a5978249b110a07e65d4510d99d4b26eb0896757fc8c7c2813e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# TenantDefinedTelemetry Policy CSP

## CustomTelemetryId

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 22H2 [10.0.22621] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/TenantDefinedTelemetry/CustomTelemetryId
```

This policy is used to let mission control what type of Edition we are currently in.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Base. |
| 1 | Education. |
| 2 | Commercial. |
