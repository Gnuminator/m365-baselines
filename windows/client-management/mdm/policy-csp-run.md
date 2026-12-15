---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-run
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "H1s31hNypZV0yWfFiIPEuIzOO+A="
last_modified: Fri, 04 Dec 2026 05:48:46 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-run
sha256: 4431e2d7b2012b232c2bf228aecf1b8cd551fb81c392d4b4d0c1df1501893893
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run Policy CSP

![Logo of Windows Insider.](images/insider.png)

Important

This CSP contains some settings that are under development and only applicable for [Windows Insider Preview builds](/en-us/windows-insider/). These settings are subject to change and may have dependencies on other features or services in preview.

## EnableModernRun

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/Policy/Config/Run/EnableModernRun
```

```Device
./Device/Vendor/MSFT/Policy/Config/Run/EnableModernRun
```

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Use the classic run dialog. |
| 1 | Use the modern run dialog. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | EnableModernRun |
| Path | Run &gt; AT &gt; System |
