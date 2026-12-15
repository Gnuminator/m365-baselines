---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-admx-pentraining
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bJM46h0mvDaewAGCj0Md8GJN0i8="
last_modified: Fri, 04 Dec 2026 05:47:35 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-pentraining
sha256: ca99a81afbf95a4c987c62e4e823708f7875cb86ce78e3f9badadbc3f418fb21
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ADMX_PenTraining Policy CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

## PenTrainingOff\_1

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_PenTraining/PenTrainingOff_1
```

Turns off Tablet PC Pen Training.

- If you enable this policy setting, users can't open Tablet PC Pen Training.
- If you disable or don't configure this policy setting, users can open Tablet PC Pen Training.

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
| Name | PenTrainingOff\_1 |
| Friendly Name | Turn off Tablet PC Pen Training |
| Location | User Configuration |
| Path | WindowsComponents &gt; Tablet PC &gt; Tablet PC Pen Training |
| Registry Key Name | SOFTWARE\Policies\Microsoft\PenTraining |
| Registry Value Name | DisablePenTraining |
| ADMX File Name | PenTraining.admx |

## PenTrainingOff\_2

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_PenTraining/PenTrainingOff_2
```

Turns off Tablet PC Pen Training.

- If you enable this policy setting, users can't open Tablet PC Pen Training.
- If you disable or don't configure this policy setting, users can open Tablet PC Pen Training.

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
| Name | PenTrainingOff\_2 |
| Friendly Name | Turn off Tablet PC Pen Training |
| Location | Computer Configuration |
| Path | WindowsComponents &gt; Tablet PC &gt; Tablet PC Pen Training |
| Registry Key Name | SOFTWARE\Policies\Microsoft\PenTraining |
| Registry Value Name | DisablePenTraining |
| ADMX File Name | PenTraining.admx |
