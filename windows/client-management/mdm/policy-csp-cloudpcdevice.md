---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-cloudpcdevice
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NobBp2H2C56R3JsTHEcV9W3lw1U="
last_modified: Fri, 04 Dec 2026 05:48:12 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-cloudpcdevice
sha256: cc96c212fe87a2476f3d491ac8601207fcd7a8f60c7fc7013d6a6d6baca09fb9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# CloudPCDevice Policy CSP

## AllowAnyUserReset

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/CloudPCDevice/AllowAnyUserReset
```

Controls whether any user (including unauthenticated) can initiate device reset operations. 0 = Not allowed. 1 = Allow Refresh only (keeps enrollment data) for any user (default). 2 = Allow full device reset for any user.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Not allowed. |
| 1 (Default) | Allow Refresh only (persist enrollment data). |
| 2 | Allow full device reset. |

## AllowAuthenticatedUserReset

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/CloudPCDevice/AllowAuthenticatedUserReset
```

Controls whether authenticated users can initiate device reset operations. 0 = Not allowed. 1 = Allow Refresh only (keeps enrollment data, reset proceeds only if user is authenticated) (default). 2 = Allow full device reset (clears enrollment, requires authentication).

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Not allowed. |
| 1 (Default) | Allow Refresh only (persist enrollment data). |
| 2 | Allow full device reset. |
