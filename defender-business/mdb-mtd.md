---
source: https://learn.microsoft.com/defender-business/mdb-mtd
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RnDmapVw9796dy1ydB/ROgUaUSU="
last_modified: Sat, 05 Dec 2026 09:20:47 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-mtd
sha256: 04e4ec5c829b918f75d9247584ffc13921ec0e9a67fde02ac4626499c17c0a9b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Mobile Threat Defense Capabilities in Microsoft Defender for Business - Microsoft Defender for Business

Microsoft Defender for Business provides advanced threat protection capabilities for devices, such as Windows and Mac clients. Defender for Business also includes mobile threat defense. Mobile threat defense capabilities help protect Android and iOS devices, without requiring you to use Microsoft Intune to onboard mobile devices.

In addition, mobile threat defense capabilities integrate with [Microsoft 365 Lighthouse](/en-us/microsoft-365/lighthouse/m365-lighthouse-overview), where Cloud Solution Providers (CSPs) can view information about vulnerable devices and help mitigate detected threats.

## What does mobile threat defense include?

The following table summarizes the capabilities that are included in mobile threat defense in Defender for Business:

| Capability | Android | iOS |
| --- | --- | --- |
| **Web Protection** Anti-phishing, blocking unsafe network connections, and support for custom indicators.  Web protection is turned on by default with [web content filtering](mdb-web-content-filtering). | ![](media/feature-present-icon.png) | ![](media/feature-present-icon.png) |
| **Malware protection** Scanning for malicious apps, including system apps. | ![](media/feature-present-icon.png) | ![](media/feature-absent-icon.png) |
| **Jailbreak detection** Detection of jailbroken devices. | ![](media/feature-absent-icon.png) | ![](media/feature-present-icon.png) |
| **Microsoft Defender Vulnerability Management** Vulnerability assessment of onboarded mobile devices. Includes vulnerability assessments for operating systems and apps for Android and iOS.  For more information, see [Use your vulnerability management dashboard in Microsoft Defender for Business](mdb-view-tvm-dashboard). | ![](media/feature-present-icon.png) | ![](media/feature-present-icon.png) ¹ |
| **Network Protection** Protection against rogue Wi-Fi related threats and rogue certificates.  Network protection is turned on by default with [next-generation protection](mdb-next-generation-protection).  As part of mobile threat defense, network protection also includes the ability to allow root certification authority and private root certification authority certificates in Intune. It also establishes trust with endpoints. | ![](media/feature-present-icon.png) ² | ![](media/feature-present-icon.png) ² |
| **Unified alerting** Alerts from all platforms are listed in the unified [Microsoft Defender portal](https://security.microsoft.com). In the navigation pane, choose **Incidents**.  For more information, see [View and manage incidents in Microsoft Defender for Business](mdb-view-manage-incidents) | ![](media/feature-present-icon.png) | ![](media/feature-present-icon.png) |
| **Conditional Access** and **conditional launch** [Conditional Access](/en-us/intune/intune-service/protect/conditional-access) and [conditional launch](/en-us/intune/intune-service/apps/app-protection-policies-access-actions) block risky devices from accessing corporate resources. <br>- Conditional Access policies require certain criteria to be met before a user can access company data on their mobile device.<br>- Conditional launch policies enable your security team to block access or wipe devices that don't meet certain criteria.<br>- Defender for Business risk signals can also be added to app protection policies. | ![](media/feature-absent-icon.png) ³ | ![](media/feature-absent-icon.png) ³ |
| **Privacy controls** Configure privacy in threat reports by controlling the data sent by Defender for Business. Privacy controls are available for admin and end users, and for both enrolled and unenrolled devices. | ![](media/feature-absent-icon.png) ³ | ![](media/feature-absent-icon.png) ³ |
| **Integration with Microsoft Tunnel** Integration with [Microsoft Tunnel](/en-us/intune/intune-service/protect/microsoft-tunnel-overview), a VPN gateway solution for Microsoft Intune. | ![](media/feature-absent-icon.png) ⁴ | ![](media/feature-absent-icon.png) ⁴ |

¹ Operating system vulnerabilities are included. Software and app vulnerabilities require Microsoft Intune. ² You can manage an allowlist of root certification authority certificates and private root certification authority certificates in Microsoft Intune. ³ Requires Microsoft Intune. ⁴ Requires Microsoft Intune. For more information, see [Prerequisites for the Microsoft Tunnel in Intune](/en-us/intune/intune-service/protect/microsoft-tunnel-prerequisites).

## How to get mobile threat defense capabilities

Mobile threat defense capabilities are now generally available to [Defender for Business](get-defender-business) customers. Here's how to get these capabilities for your organization:

1. Make sure that Defender for Business finished provisioning. In the [Microsoft Defender portal](https://security.microsoft.com), go to **Assets** &gt; **Devices**.

    - The message, *Hang on! We're preparing new spaces for your data and connecting them* means Defender for Business isn't finished provisioning. The process can take up to 24 hours to complete.
    - If you see a list of devices, or you're prompted to onboard devices, it means Defender for Business provisioning is complete.
2. Review and, if necessary, edit your [next-generation protection policies](mdb-next-generation-protection).
3. Review and, if necessary, edit your [firewall policies and custom rules](mdb-firewall).
4. Review and, if necessary, edit your [web content filtering](mdb-web-content-filtering) policy.
5. To onboard mobile devices, see the "Use the Microsoft Defender app" procedures in [Onboard devices to Microsoft Defender for Business](mdb-onboard-devices).
