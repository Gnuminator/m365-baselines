---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-admx-winsrv
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "anp/cP3abgDzcUJWOVvyQApjSYA="
last_modified: Fri, 04 Dec 2026 05:48:00 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-winsrv
sha256: 06869af01f2c8dde10b25d538dd8990804c92b1267341e96f5c8437761082b91
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ADMX_Winsrv Policy CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

## AllowBlockingAppsAtShutdown

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_Winsrv/AllowBlockingAppsAtShutdown
```

Note

This policy setting applies to all sites in Trusted zones.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | AllowBlockingAppsAtShutdown |
| Friendly Name | Turn off automatic termination of applications that block or cancel shutdown |
| Location | Computer Configuration |
| Path | System &gt; Shutdown Options |
| Registry Key Name | Software\Policies\Microsoft\Windows\System |
| Registry Value Name | AllowBlockingAppsAtShutdown |
| ADMX File Name | Winsrv.admx |
