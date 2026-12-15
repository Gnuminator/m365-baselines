---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-camera
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MsbJxJBeEtmSzU3aGJjnHxm3w/8="
last_modified: Fri, 04 Dec 2026 04:26:52 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-camera
sha256: b69d62c7bd154bace648bac6b94276ec53bf46814d507cc11f8c1e8b57da97e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Camera Policy CSP

## AllowCamera

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Camera/AllowCamera
```

This policy setting allow the use of Camera devices on the machine.

- If you enable or don't configure this policy setting, Camera devices will be enabled.
- If you disable this property setting, Camera devices will be disabled.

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
| 1 (Default) | Allowed. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | L\_AllowCamera |
| Friendly Name | Allow Use of Camera |
| Location | Computer Configuration |
| Path | Windows Components &gt; Camera |
| Registry Key Name | software\Policies\Microsoft\Camera |
| Registry Value Name | AllowCamera |
| ADMX File Name | Camera.admx |

## ConfigureCameraOptions

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Camera/ConfigureCameraOptions
```

This policy will allow camera mode to be managed by IT admins and enable camera to run in safe or auto share mode.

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
| 1 | AutoShare - Allow camera access by multiple applications simultaneously. |
| 2 | SafeMode - The camera is configured to auto‑share and operate in a non‑accelerated mode, bypassing OEM/IHV‑provided plugins where applicable. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | ConfigureCameraOptions |
| Path | Camera &gt; AT &gt; WindowsComponents &gt; L\_Camera\_GroupPolicyCategory |
| Element Name | ConfigureCameraOptions\_Enum |
