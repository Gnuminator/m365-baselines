---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-eap
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qm9B0cgLXqhs+3ZeLZFs0omO3e0="
last_modified: Fri, 04 Dec 2026 05:48:21 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-eap
sha256: 08cab52c7093c28fcec94ca6e5e98e3208e386dda04e37482f548cd20b99f19e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Eap Policy CSP

## AllowTLS1\_3

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Eap/AllowTLS1_3
```

Added in Windows 10, version 21H1. Allow or disallow use of TLS 1.3 during EAP client authentication.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Use of TLS version 1.3 isn't allowed for authentication. |
| 1 (Default) | Use of TLS version 1.3 is allowed for authentication. |
