---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-controlpolicyconflict
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JHEdE2htLxBjDGsStq/rUUto5QU="
last_modified: Mon, 07 Dec 2026 07:53:46 GMT
learn_updated_at: 2026-12-07T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-controlpolicyconflict
sha256: 5cadfea06d6d686c3b58d6c48611197c3c06bb3406cc0ac26d44e530ddbbc047
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ControlPolicyConflict Policy CSP

## MDMWinsOverGP

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ControlPolicyConflict/MDMWinsOverGP
```

If set to 1 then any MDM policy that's set that has an equivalent GP policy will result in GP service blocking the setting of the policy by GP MMC. Setting the value to 0 (zero) or deleting the policy will remove the GP policy blocks restore the saved GP policies.

Note

MDMWinsOverGP only applies to policies in Policy CSP. MDM policies win over Group Policies where applicable. Not all Group Policies are available via MDM or CSP. MDMWinsOverGP doesn't apply to other MDM settings with equivalent GP settings that are defined in other CSPs such as the [Defender CSP](defender-csp). As a result, don't configure the same settings in both GPO and MDM policies unless the settings are under the control of MDMWinsOverGP. Otherwise, there's a race condition and no guarantee which one wins.

Note

To reduce policy conflicts related to update management, use **IgnoreWindowsUpdateGroupPolicies** instead of MDMWinsOverGP. When **IgnoreWindowsUpdateGroupPolicies** is enabled, Group Policy settings for Windows Update are ignored and only MDM policy values are applied. This configuration allows MDM-managed devices to bypass conflicting Group Policy configurations. See [Update Policy CSP](/en-us/windows/client-management/mdm/policy-csp-update#ignorewindowsupdategrouppolicies) to learn more about **IgnoreWindowsUpdateGroupPolicies**.

Use this policy to ensure that MDM policy wins over GP when you configure policy on the MDM channel. The default value is 0. If you set this policy value to 1, the MDM policies in Policy CSP behave as described.

Note

In Windows 10 version 1803, this policy doesn't support the Delete command and doesn't support setting the value to 0 again after it was previously set to 1.

Set the policy at every sync to ensure the device removes any settings that conflict with MDM, just as it does on the very first set of the policy. This action ensures that:

>
> - GP settings that correspond to MDM-applied settings don't conflict.
> - The current Policy Manager policies refresh from what MDM has set.
> - Any values set by scripts or users outside of GP that conflict with MDM are removed.
>

The [Policy DDF](configuration-service-provider-ddf) contains the following tags to identify the policies with equivalent GP:

>
> - &lt;MSFT:ADMXBacked&gt;
> - &lt;MSFT:ADMXMapped&gt;
> - &lt;MSFT:GPRegistryMappedName&gt;
> - &lt;MSFT:GPDBMappedName&gt;
>

For the list MDM-GP mapping list, see [Policies in Policy CSP supported by Group Policy](policies-in-policy-csp-supported-by-group-policy).

The MDM Diagnostic report shows the applied configurations states of a device including policies, certificates, configuration sources, and resource information. The report includes a list of blocked GP settings because the MDM equivalent is configured, if any. To get the diagnostic report, go to **Settings** &gt; **Accounts** &gt; **Access work or school** &gt; and then select the desired work or school account. Scroll to the bottom of the page to **Advanced Diagnostic Report** and then select **Create Report**.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | . |
| 1 | The MDM policy is used and the GP policy is blocked. |
