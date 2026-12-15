---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-admx-leakdiagnostic
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "K0IDEHkccP52FV7Asd6qmydDrQA="
last_modified: Fri, 04 Dec 2026 05:47:23 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-leakdiagnostic
sha256: 52fc2cd695c76f992e887690476f526c4c540ded12e3505f189ee478895eebca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ADMX_LeakDiagnostic Policy CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

## WdiScenarioExecutionPolicy

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_LeakDiagnostic/WdiScenarioExecutionPolicy
```

This policy setting determines whether Diagnostic Policy Service (DPS) diagnoses memory leak problems.

- If you enable or don't configure this policy setting, the DPS enables Windows Memory Leak Diagnosis by default.
- If you disable this policy setting, the DPS isn't able to diagnose memory leak problems.

This policy setting takes effect only under the following conditions:

- If the diagnostics-wide scenario execution policy isn't configured.
- When the Diagnostic Policy Service is in the running state. When the service is stopped or disabled, diagnostic scenarios aren't executed.

Note

The DPS can be configured with the Services snap-in to the Microsoft Management Console.

No operating system restart or service restart is required for this policy to take effect. Changes take effect immediately.
[!NOTE]
For Windows Server systems, this policy setting applies only if the Desktop Experience optional component is installed and the Remote Desktop Services role is not installed.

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
| Name | WdiScenarioExecutionPolicy |
| Friendly Name | Configure Scenario Execution Level |
| Location | Computer Configuration |
| Path | System &gt; Troubleshooting and Diagnostics &gt; Windows Memory Leak Diagnosis |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\WDI{eb73b633-3f4e-4ba0-8f60-8f3c6f53168f} |
| ADMX File Name | LeakDiagnostic.admx |
