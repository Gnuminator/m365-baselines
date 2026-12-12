---
source: https://learn.microsoft.com/intune/device-security/mobile-threat-defense/checkpoint-harmony
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "E0L67NNvQrrXr1hGmsXsMeVxjHY="
last_modified: Fri, 04 Dec 2026 08:29:39 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/mobile-threat-defense/checkpoint-harmony
sha256: 842676b5d4c707d8d1e6ed9fe7fcf58e3ea2eb96451c7af37f2980b3c84c2b0a
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Check Point Harmony Mobile Mobile Threat Defense Intune - Microsoft Intune

You can control mobile device access to corporate resources using Conditional Access based on risk assessment conducted by Check Point Harmony Mobile, a mobile threat defense solution that integrates with Microsoft Intune. Risk is assessed based on telemetry collected from devices running the Harmony Mobile Protect app.

You can configure Conditional Access policies based on Check Point Harmony Mobile risk assessment enabled through Intune device compliance policies, which you can use to allow or block noncompliant devices to access corporate resources based on detected threats.

## Supported platforms

- **Android 8 and later**
- **iOS 12 and later**

## Prerequisites

- Microsoft Entra ID P1
- Microsoft Intune Plan 1 subscription
- Check Point Harmony Mobile Threat Defense subscription

    - See the [CheckPoint Harmony website](https://www.checkpoint.com/harmony).

## How do Intune and Check Point Harmony Mobile help protect your company resources?

Check Point Harmony Mobile app for Android and iOS/iPadOS captures file system, network stack, and device and application telemetry where available, then sends the telemetry data to the Check Point Harmony cloud service to assess the device's risk for mobile threats.

The Intune device compliance policy includes a rule for Check Point Harmony Mobile Threat Defense, which is based on the Check Point Harmony risk assessment. When this rule is enabled, Intune evaluates device compliance with the policy that you enabled. If the device is found noncompliant, users are blocked access to corporate resources like Exchange Online and SharePoint Online. Users also receive guidance from the Harmony Mobile Protect app installed in their devices to resolve the issue and regain access to corporate resources.

Here are some common scenarios:

### Control access based on threats from malicious apps

When malicious apps such as malware are detected on devices, you can block devices until the threat is resolved:

- Connecting to corporate e-mail
- Syncing corporate files with the OneDrive for Work app
- Accessing company apps

*Block when malicious apps are detected:*

![Product flow for blocking access due to malicious apps.](media/checkpoint-harmony/checkpoint-mtd-2.png)

*Access granted on remediation:*

![Product flow for granting access when malicious apps are remediated.](media/checkpoint-harmony/checkpoint-mtd-3.png)

### Control access based on threat to network

Detect threats like **Man-in-the-middle** in network, and protect access to Wi-Fi networks based on the device risk.

*Block network access through Wi-Fi:*

![Product flow for blocking access through Wi-Fi due to an alert.](media/checkpoint-harmony/checkpoint-mtd-4.png)

*Access granted on remediation:*

![ Product flow for granting access through Wi-Fi after the alert is remediated.](media/checkpoint-harmony/checkpoint-mtd-5.png)

### Control access to SharePoint Online based on threat to network

Detect threats like **Man-in-the-middle** in network, and prevent synchronization of corporate files based on the device risk.

*Block SharePoint Online when network threats are detected:*

![Product flow for blocking access to the organizations files due to an alert.](media/checkpoint-harmony/checkpoint-mtd-6.png)

*Access granted on remediation:*

![Product flow for granting access to the organizations files after the alert is remediated.](media/checkpoint-harmony/checkpoint-mtd-7.png)

### Control access on unenrolled devices based on threats from malicious apps

When the Check Point Harmony Mobile Threat Defense solution considers a device to be infected:

![Product flow for App protection policies to block access due to malware.](media/checkpoint-harmony/harmony-app-policy-block.png)

Access is granted on remediation:

![ Product flow for App protection policies to grant access after malware is remediated.](media/checkpoint-harmony/harmony-app-policy-remediated.png)
