---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-federatedauthentication
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "w157wwAk2yTLw1igeyHpIYluLAc="
last_modified: Fri, 04 Dec 2026 05:48:24 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-federatedauthentication
sha256: 6b250773227332a574a5e285358b767dd5c28dfa858093aae1afaa390f876db4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# FederatedAuthentication Policy CSP

## EnableWebSignInForPrimaryUser

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 22H2 [10.0.22621] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/FederatedAuthentication/EnableWebSignInForPrimaryUser
```

Specifies whether web-based sign-in is enabled with the Primary User experience.

Note

Web Sign-in is only supported on Microsoft Entra joined PCs.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Feature defaults as appropriate for edition and device capabilities. As of now, all editions/devices exhibit Disabled behavior by default. However, this may change for future editions/devices. |
| 1 | Enabled. Web Sign-in Credential Provider will be enabled for device sign-in. |
| 2 | Disabled. Web Sign-in Credential Provider won't be enabled for device sign-in. |
