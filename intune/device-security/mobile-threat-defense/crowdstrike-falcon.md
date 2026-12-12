---
source: https://learn.microsoft.com/intune/device-security/mobile-threat-defense/crowdstrike-falcon
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "b3JX3+BrlTEBdjBY3Uq2dl1uIm4="
last_modified: Fri, 04 Dec 2026 03:00:38 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/mobile-threat-defense/crowdstrike-falcon
sha256: 63f0e6c99d09ec2f6f6fb72414b7ad50138cef7e92beca32992d4f84915aa584
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Use CrowdStrike Falcon for Mobile with Microsoft Intune - Microsoft Intune

You can control mobile device access to corporate resources using Conditional Access based on risk assessment conducted by CrowdStrike Falcon for Mobile. CrowdStrike Falcon is a mobile threat defense solution that integrates with Microsoft Intune. Risk is assessed based on telemetry collected from devices running the CrowdStrike Falcon app.

You can configure Conditional Access policies based on CrowdStrike Falcon for Mobile risk assessment enabled through Intune device compliance policies. These policies can allow or block noncompliant devices to access corporate resources based on detected threats.

## Prerequisites

- Microsoft Entra ID P1
- Microsoft Intune Plan 1 subscription
- CrowdStrike Falcon for Mobile subscription. See the [CrowdStrike Falcon for Mobile](https://www.crowdstrike.com/products/endpoint-security/falcon-for-mobile/) website.

## Supported platforms

- **Android 9.0 and later**
- **iOS 15.0 and later**

## How do Intune and CrowdStrike Falcon for Mobile help protect your company resources?

CrowdStrike Falcon app for Android and iOS/iPadOS captures available telemetry for the file system, network stack, device, and applications. The captured telemetry data is then sent to the CrowdStrike Falcon for Mobile cloud service to assess the device's risk for mobile threats.

The Intune device compliance policy includes a rule for CrowdStrike Falcon for Mobile Threat Defense, which is based on the CrowdStrike Falcon for Mobile risk assessment. When this rule is enabled, Intune evaluates device compliance with the policy that you enabled. If the device is found noncompliant, users are blocked access to corporate resources like Exchange Online and SharePoint Online. Users also receive guidance from the CrowdStrike Falcon app installed in their devices to resolve the issue and regain access to corporate resources.

Here are some common scenarios:

### Control access based on threats from malicious apps

When malicious apps such as malware are detected on devices, you can block devices until the threat is resolved:

- Connecting to corporate e-mail
- Syncing corporate files with the OneDrive for Work app
- Accessing company apps

*Block when malicious apps are detected:*

![Product flow for blocking access due to malicious apps.](media/crowdstrike-falcon/crowdstrike-malicious-apps-blocked.png)

*Access granted on remediation:*

![Product flow for granting access when malicious apps are remediated.](media/crowdstrike-falcon/crowdstrike-malicious-apps-unblocked.png)

### Control access based on threat to network

Detect threats like **Man-in-the-middle** in network, and protect access to Wi-Fi networks based on the device risk.

*Block network access through Wi-Fi:*

![Product flow for blocking access through Wi-Fi due to an alert.](media/crowdstrike-falcon/crowdstrike-network-wifi-blocked.png)

*Access granted on remediation:*

![ Product flow for granting access through Wi-Fi after the alert is remediated.](media/crowdstrike-falcon/crowdstrike-network-wifi-unblocked.png)

### Control access to SharePoint Online based on threat to network

Detect threats like **Man-in-the-middle** in network, and prevent synchronization of corporate files based on the device risk.

*Block SharePoint Online when network threats are detected:*

![Product flow for blocking access to the organizations files due to an alert.](media/crowdstrike-falcon/crowdstrike-network-spo-blocked.png)

*Access granted on remediation:*

![Product flow for granting access to the organizations files after the alert is remediated.](media/crowdstrike-falcon/crowdstrike-network-spo-unblocked.png)
