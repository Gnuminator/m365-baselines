---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-secureboot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nS4V26STJGakyI2Pkcn3If2bLhM="
last_modified: Fri, 04 Dec 2026 05:48:46 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-secureboot
sha256: 334a765ca07b1812dd80f7bdb90090f06586bb6dfe5806405c9d2feac08c6935
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SecureBoot Policy CSP

## ConfigureHighConfidenceOptOut

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 21H2 [10.0.19044] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/SecureBoot/ConfigureHighConfidenceOptOut
```

This policy provides permission to opt out of high confidence buckets that will automatically be applied as part of the LCU.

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
| 1 | (Enabled) Opt out of high confidence buckets that will automatically be applied as part of the LCU. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | SecureBoot\_HighConfidenceOptOut |
| Path | SecureBoot &gt; AT &gt; WindowsComponents &gt; SecureBootCategory |

## ConfigureMicrosoftUpdateManagedOptIn

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 21H2 [10.0.19044] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/SecureBoot/ConfigureMicrosoftUpdateManagedOptIn
```

This policy controls provides permission to opt-in to CFR servicing (Microsoft Managed)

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

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | SecureBoot\_MicrosoftUpdateManagedOptIn |
| Path | SecureBoot &gt; AT &gt; WindowsComponents &gt; SecureBootCategory |

## EnableSecurebootCertificateUpdates

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 21H2 [10.0.19044] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/SecureBoot/EnableSecurebootCertificateUpdates
```

This policy enables the Secure Boot certificate update process. Setting this to Enabled causes the new Secure Boot certificates to be installed and installs the 2023 signed boot manager for all devices where the policy is applied.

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
| 22852 | (Enabled) Initiates the deployment of new secure boot certificates and related updates. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | SecureBoot\_AvailableUpdatesPolicy |
| Path | SecureBoot &gt; AT &gt; WindowsComponents &gt; SecureBootCategory |
