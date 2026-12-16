---
source: https://learn.microsoft.com/security/zero-trust/manage-devices-with-intune-monitor-risk
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PRUIOH8974dBLaO1/HcEfW6STxA="
last_modified: Fri, 04 Dec 2026 08:56:20 GMT
learn_updated_at: 2026-05-31T12:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/manage-devices-with-intune-monitor-risk
sha256: ea202bfd7bf6fbe95a9444186c0dd288d0ba735e4df01608a316872e4039f2e9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 6. Monitor device risk and compliance for security baselines

After your organization deploys Microsoft Defender for Endpoint, you can gain greater insights and protection of your devices by integrating Microsoft Intune with Defender for Endpoint. For mobile devices, this includes the ability to monitor device risk as a condition for access. For Windows devices, you can monitor compliance of these devices to security baselines.

Deploying Microsoft Defender for Endpoint includes onboarding endpoints. If you used Intune to onboard endpoints (recommended), then you've connected Intune to Defender for Endpoint. If you used a different method to onboard endpoints to Defender for Endpoint, see [Configure Microsoft Defender for Endpoint in Intune](/en-us/mem/intune-service/protect/advanced-threat-protection-configure) to ensure you set up the service-to-service connection between Intune and Defender for Endpoint.

[![The integration of Microsoft Intune with Microsoft Defender for Endpoint, including how Defender for Endpoint shares its signals with Microsoft Defender XDR.](media/devices/devices-defender-for-endpoint-steps.svg)](media/devices/devices-defender-for-endpoint-steps.svg#lightbox)

In this illustration:

- Microsoft Defender for Endpoint greatly increases the sophistication of threat protection for devices.
- Microsoft Intune allows you to set app protection policies and manage devices (including configuration changes). Defender for Endpoint continuously monitors your devices for threats, and can take automated action to remediate attacks.
- You can use Intune to onboard devices to Defender for Endpoint, which enables these devices to work with Microsoft Purview Endpoint Data Loss Prevention (DLP).

This article includes these steps:

- Monitor device risk
- Monitor compliance for security baselines

If Defender for Endpoint hasn’t already been set up, work with your threat protection admin to [set up the evaluation and pilot environment](/en-us/defender-xdr/pilot-deploy-defender-endpoint). You can work with the pilot group to try out the capabilities in this article.

## Monitor device risk as a condition for access

With Microsoft Defender for Endpoint deployed, you can take advantage of threat risk signals. This allows you to block access to devices based on their risk score. Microsoft recommends allowing access to devices with a risk score of medium or lower.

For Android and iOS/iPadOS, threat signals can be used within your app protection policies. For more information, see [Create and assign app protection policy to set device risk level](/en-us/mem/intune-service/protect/advanced-threat-protection-configure#create-and-assign-compliance-policy-to-set-device-risk-level).

For all platforms, you can set the risk level in the existing device compliance policies. For more information, see [Create a Conditional Access policy](/en-us/mem/intune-service/protect/advanced-threat-protection-configure#create-a-conditional-access-policy).

## Deploy security baselines and monitor compliance for these settings

Applies to: Windows 10, Windows 11

The [Step 5. Deploy configuration profiles](manage-devices-with-intune-configuration-profiles) article recommends getting started with configuration profiles by using the Intune security baselines that are available for Windows 10 and Windows 11. Intune also includes security baselines for Microsoft Defender for Endpoint that provide settings to optimize all the security controls in the Defender for Endpoint stack, including settings for endpoint detection and response (EDR).

Ideally, devices onboarded to Defender for Endpoint would receive both baselines: the security baseline for Windows to initially secure Windows, and then the Defender for Endpoint security baseline layered on top to optimally configure the Defender for Endpoint security controls.

To benefit from the latest data on risks and threats and to minimize conflicts as baselines evolve, always apply the latest versions of the baselines across all products as soon as they're released.

Using Defender for Endpoint, you can monitor compliance for these baselines.

[![A screenshot example of the card in Defender for Endpoint for monitoring compliance for security baselines.](media/devices/secconmgmt-baseline-card.png)](media/devices/secconmgmt-baseline-card.png#lightbox)

To deploy security baselines and monitor compliance for these settings, use the steps in this table.

| Step | Description |
| --- | --- |
| 1 | Review key concepts and compare the Microsoft Defender for Endpoint and the Windows security baselines in Intune.  To learn about recommendations for Defender for Endpoint, see [Increase compliance to the Microsoft Defender for Endpoint security baseline](/en-us/defender-endpoint/configure-machines-security-baseline).  To review the list of security baselines that are available with Intune, and how to avoid conflicts, see [Use security baselines to configure Windows devices in Intune](/en-us/mem/intune-service/protect/security-baselines). |
| 2 | Use Intune to deploy the security baseline for Windows settings. For more information, see related guidance in [Step 5. Deploy device profiles](manage-devices-with-intune-configuration-profiles). |
| 3 | Use Intune to deploy Defender for Endpoint baseline settings. To create the profile and choose the correct baseline, see [Manage security baseline profiles in Microsoft Intune](/en-us/intune/intune-service/protect/security-baselines-configure).  You can also follow the instructions as [Review and assign the Microsoft Defender for Endpoint security baseline](/en-us/defender-endpoint/configure-machines-security-baseline#review-and-assign-the-microsoft-defender-for-endpoint-security-baseline) in the Defender for Endpoint documentation. |
| 4 | In the Defender for Endpoint documentation, review [Ensure your devices are configured properly](/en-us/defender-endpoint/configure-machines) and the [Security baseline card on device configuration management](/en-us/defender-endpoint/configure-machines-security-baseline#monitor-compliance-to-the-defender-for-endpoint-security-baseline). |
