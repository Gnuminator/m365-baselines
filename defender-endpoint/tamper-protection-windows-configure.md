---
source: https://learn.microsoft.com/defender-endpoint/tamper-protection-windows-configure
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "MrEiuS1N8MOKEAePLdd+RtFdwJY="
last_modified: Fri, 04 Dec 2026 03:15:00 GMT
learn_updated_at: 2026-11-17T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/tamper-protection-windows-configure
sha256: 2907bd7d1e1d6d3a63e5dfc49824101dcc0e6e14ea214351ac062a27e105d4a7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure tamper protection for Microsoft Defender Antivirus on Windows - Microsoft Defender for Endpoint

[Tamper protection](tamper-protection-overview) helps prevent certain security settings, such as virus and threat protection, from being disabled or changed. Use the methods described in this article to configure tamper protection for Microsoft Defender Antivirus on Windows devices.

To configure tamper protection for Microsoft Defender for Endpoint on macOS, see [Configure tamper protection for Microsoft Defender for Endpoint on macOS](tamper-protection-macos-configure).

To protect organization-managed Microsoft Defender Antivirus exclusion lists from unauthorized changes, see [Protect Microsoft Defender Antivirus exclusions with tamper protection](tamper-protection-antivirus-exclusions).

For answers to common questions, see [Frequently asked questions about tamper protection](tamper-protection-faq). For help with blocked settings and exclusion protection, see [Troubleshoot problems with tamper protection](tamper-protection-troubleshoot).

Important

When tamper protection is turned on, [tamper-protected settings](tamper-protection-overview#what-happens-when-tamper-protection-is-turned-on) can't be changed. Changes to these settings might appear to succeed, but tamper protection blocks the changes. Use [troubleshooting mode](troubleshooting-mode-enable) to temporarily disable tamper protection when you need to change a protected setting.

A policy that manages tamper protection takes precedence over the organization-wide setting in the Microsoft Defender portal. A policy or portal setting also takes precedence over a setting that a local administrator configures in the Windows Security app.

## Prerequisites

For operating system, product version, licensing, permissions, and device-management requirements, see [Requirements for tamper protection](tamper-protection-overview#requirements-for-tamper-protection).

## Configure tamper protection in Microsoft Intune

Microsoft Intune is the recommended tool for configuring and distributing Defender for Endpoint features to devices. However, Intune is a separate product that isn't part of Defender for Endpoint, and it isn't included in all subscriptions. To use Intune, you need a subscription that includes it, or you can buy it separately as a standalone subscription or add-on. If you don't have Intune, you can use any of the other methods in this article. For more information, see [Microsoft Intune licensing](/en-us/intune/intune-service/fundamentals/licenses).

To configure tamper protection in Intune, use an endpoint security **Antivirus** policy. For detailed instructions, see [Create endpoint security policies](/en-us/intune/intune-service/protect/endpoint-security-policy#create-endpoint-security-policies) or [Modify existing policies](/en-us/intune/device-configuration/endpoint-security/manage-policies#modify-existing-policies) (links open new tabs in the Intune documentation).

Assign the policy to your entire organization or to selected user or device groups. You can also exclude specific groups from the policy assignment.

When you create the policy, use these specific settings:

- **Policy type**: Go to **Manage** &gt; **Antivirus** on the **Endpoint security | Overview** page at [https://intune.microsoft.com/#view/Microsoft_Intune_Workflows/SecurityManagementMenu/~/overview](https://intune.microsoft.com/#view/Microsoft_Intune_Workflows/SecurityManagementMenu/%7E/overview), and then select ![](media/defender-portal-icon-create.png)**Create policy**.
- **Platform**: Select **Windows**.
- **Profile**: Select **Windows Security Experience**.

When you create or modify the policy, use these specific settings on the **Configuration settings** tab:

- **Tamper protection (device)** in the **Defender** section: Select **On**.

## Configure tamper protection in the Microsoft Defender portal

Note

Tamper protection is on by default for new deployments as part of [built-in protection](built-in-protection).

If tamper protection is deployed and managed through Intune, the Intune policy takes precedence. Changing the setting in the Defender portal doesn't change the policy-managed state. Instead, the Defender portal setting restricts tamper-protected settings to their secure default values.

On the **Advanced features** page in the Microsoft Defender portal at https://security.microsoft.com/preferences2/endpoints, slide the **Tamper protection** toggle to ![](media/toggle-on.png)**On** or ![](media/toggle-off.png)**Off**.

[![Screenshot of tamper protection turned on in the Microsoft Defender portal.](/en-us/defender/media/mde-turn-tamperprotectionon.png)](/en-us/defender/media/mde-turn-tamperprotectionon.png#lightbox)

## Configure tamper protection using Microsoft Configuration Manager

Note

Configuration Manager doesn't support configuring tamper protection directly. Use [tenant attach](/en-us/intune/configmgr/tenant-attach/endpoint-security-get-started) to deploy the setting from the Intune admin center. Tenant attach synchronizes on-premises Configuration Manager devices with the Microsoft Intune admin center so you can deploy endpoint security policies to device collections.

To configure tamper protection for tenant-attached devices, use an endpoint security **Antivirus** policy. For detailed instructions, see [Create endpoint security policies](/en-us/intune/intune-service/protect/endpoint-security-policy#create-endpoint-security-policies) or [Modify existing policies](/en-us/intune/device-configuration/endpoint-security/manage-policies#modify-existing-policies) (links open new tabs in the Intune documentation).

When you create the policy, use these specific settings:

- **Policy type**: Go to **Manage** &gt; **Antivirus** on the **Endpoint security | Overview** page at [https://intune.microsoft.com/#view/Microsoft_Intune_Workflows/SecurityManagementMenu/~/overview](https://intune.microsoft.com/#view/Microsoft_Intune_Workflows/SecurityManagementMenu/%7E/overview), and then select ![](media/defender-portal-icon-create.png)**Create policy**.
- **Platform**: Select **Windows (ConfigMgr)**.
- **Profile**: Select **Windows Security experience (ConfigMgr)**.

When you create or modify the policy, use these specific settings on the **Configuration settings** tab:

- **Enable tamper protection to prevent Microsoft Defender from being disabled** in the **Windows Security** section: Select **Enabled**.

![Screenshot of Windows Security settings with tamper protection enabled.](media/tamper-protect-configmgr.png)

## Configure tamper protection using the Windows Security app

You can use the [Windows Security app](https://support.microsoft.com/Windows/Security/Windows-Security/stay-protected-with-the-windows-security-app) to configure tamper protection on an individual device.

Use the following steps to turn tamper protection on or off:

1. In the **Windows Security** app on the device, go to **Virus & threat protection**.
2. In the **Virus & threat protection** pane, in the **Virus & threat protection settings** section, select **Manage settings**.
3. In the **Virus & threat protection settings** pane, slide the **Tamper Protection** toggle to ![](media/toggle-on.png)**On** or ![](media/toggle-off.png)**Off**.

    [![Screenshot of tamper protection turned on in the Windows Security app.](media/tamperprotectionturnedon.png)](media/tamperprotectionturnedon.png#lightbox)

## Configure tamper protection using PowerShell

You can't use PowerShell to configure tamper protection during normal operation.

### Temporarily disable tamper protection using PowerShell

The PowerShell command to temporarily disable tamper protection works only while the device is in [Defender for Endpoint troubleshooting mode](troubleshooting-mode-enable).

For instructions, see [Temporarily disable tamper protection using PowerShell](troubleshooting-mode-enable#temporarily-disable-tamper-protection-using-powershell).

### Determine the status of tamper protection and real-time protection using PowerShell

To determine the current status of tamper protection and real-time protection on a device, run the following command:

```powershell
Get-MpComputerStatus | Select-Object IsTamperProtected, RealTimeProtectionEnabled
```

The value `True` means the setting is enabled. The value `False` means the setting is disabled.
