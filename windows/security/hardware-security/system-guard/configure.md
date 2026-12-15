---
source: https://learn.microsoft.com/windows/security/hardware-security/system-guard/configure
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dG87pxu/Gtn9P3dEs/mhX2giJiM="
last_modified: Fri, 04 Dec 2026 05:29:23 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/system-guard/configure
sha256: d72a632df116be418fe187a0f5e2586ed5d4b64cd0d4159c19284a3ea83d1868
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure System Guard Secure Launch

This article explains how to configure and verify System Guard Secure Launch on Windows client devices. For the relationship between Secure Launch, DRTM, SMM protection, and attestation, see [System Guard overview](./).

## Prerequisites

Before enabling Secure Launch, verify that the device has:

- Processor and firmware support for Secure Launch. See [Platform requirements](requirements).
- TPM 2.0 and the platform capabilities required for [Virtualization-based security](/en-us/windows-hardware/design/device-experiences/oem-vbs).
- A supported [Windows edition and license](./#windows-edition-and-licensing-requirements).

The device manufacturer supplies the underlying firmware implementation. Enabling Secure Launch through Windows policy doesn't add hardware or firmware capabilities that the device lacks.

## How to enable System Guard Secure Launch

You can enable System Guard Secure Launch by using any of these options:

- Mobile Device Management (MDM)
- Group Policy
- Windows Security settings
- Registry

### Mobile Device Management

Use the DeviceGuard Policy CSP setting [ConfigureSystemGuardLaunch](/en-us/windows/client-management/mdm/policy-csp-deviceguard#configuresystemguardlaunch).

Set the policy to `1` to enable Secure Launch on supported hardware. A value of `2` disables it, and `0` leaves it unmanaged and configurable by an administrator. This setting controls Secure Launch, not every capability described under System Guard.

### Group Policy

1. Select **Start** &gt; type and then select **Edit group policy**.
2. Select **Computer Configuration** &gt; **Administrative Templates** &gt; **System** &gt; **Device Guard** &gt; **Turn On Virtualization Based Security**.
3. Set the policy to **Enabled**, and set **Secure Launch Configuration** to **Enabled**.
4. Select **Apply**, then **OK**.

    [![Secure Launch Configuration.](../images/secure-launch-group-policy.png)](../images/secure-launch-group-policy.png#lightbox)

### Windows Security

Open **Windows Security**, and select **Device security** &gt; **Core isolation**. Set **Firmware protection** to **On**.

![Windows Security settings.](../images/secure-launch-security-app.png)

### Registry

1. Open Registry editor.
2. Select **HKEY\_LOCAL\_MACHINE** &gt; **SYSTEM** &gt; **CurrentControlSet** &gt; **Control** &gt; **DeviceGuard** &gt; **Scenarios**.
3. Right-click **Scenarios** &gt; **New** &gt; **Key** and name the new key **SystemGuard**.
4. Right-click **SystemGuard** &gt; **New** &gt; **DWORD (32-bit) Value** and name the new DWORD **Enabled**.
5. Double-click **Enabled**, change the value to **1**, and click **OK**.

    ![Secure Launch Registry.](../images/secure-launch-registry.png)

## How to verify System Guard Secure Launch is configured and running

To verify that Secure Launch is running, use System Information (MSInfo32). Select **Start**, search for **System Information**, and look under **Virtualization-based Security Services Running** and **Virtualization-based Security Services Configured**.

Check the running state as well as the configured state. A configured policy alone doesn't establish that Secure Launch is running on the device.

[![Verifying Secure Launch is running in the Windows Security settings.](../images/secure-launch-msinfo.png)](../images/secure-launch-msinfo.png#lightbox)

For related platform and feature requirements, see [System Guard platform requirements](requirements), [Virtualization-based security](/en-us/windows-hardware/design/device-experiences/oem-vbs), [App Control for Business and virtualization-based protection](../../application-security/application-control/introduction-to-virtualization-based-security-and-appcontrol), and [Credential Guard](../../identity-protection/credential-guard/). These features have their own configuration guidance.

Note

For more information around AMD processors, see [Microsoft Security Blog: Force firmware code to be measured and attested by Secure Launch on Windows 10](https://www.microsoft.com/security/blog/2020/09/01/force-firmware-code-to-be-measured-and-attested-by-secure-launch-on-windows-10/).
