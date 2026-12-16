---
source: https://learn.microsoft.com/defender-endpoint/web-threat-protection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nZOrCg7MwYCqMsvQg+JYQwpBo40="
last_modified: Mon, 14 Dec 2026 13:39:33 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/web-threat-protection
sha256: 30b1bf10c8fc9ce9cfeeee835a29053751da5e9ebbdaa0fed9e26dcac8ff75d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect your organization against web threats - Microsoft Defender for Endpoint

Web threat protection is part of [Web protection](web-protection-overview) in Defender for Endpoint. It uses [network protection](network-protection) to secure your devices against web threats. By integrating with Microsoft Edge and popular third-party browsers like Chrome and Firefox, web threat protection stops web threats without a web proxy and can protect devices while they're away or on premises. Web threat protection stops access to phishing sites, malware vectors, exploit sites, untrusted or low-reputation sites, and sites that you've blocked because they're in your [custom indicator list](indicators-overview).

Before you configure web threat protection, review the Prerequisites section, which requires enabling network protection or Microsoft Defender SmartScreen.

Note

It might take up to two hours for devices to receive new custom indicators.

## Prerequisites

Web threat protection uses network protection to provide web browsing security in Edge (excepting Windows devices), non-Microsoft web browsers and nonbrowser processes. On Windows devices, web threat protection in Edge uses Microsoft Defender SmartScreen and network protection isn't required to be enabled.

To turn on Microsoft Defender SmartScreen in Edge: [Configure Microsoft Defender SmartScreen](/en-us/deployedge/microsoft-edge-policies#smartscreenenabled).

To turn on network protection on your devices:

- Edit the Defender for Endpoint security baseline under **Web & Network Protection** to enable network protection before deploying or redeploying it. [Learn about reviewing and assigning the Defender for Endpoint security baseline](configure-machines-security-baseline#review-and-assign-the-microsoft-defender-for-endpoint-security-baseline)
- Turn network protection on using Intune device configuration, SCCM, Group Policy, or your MDM solution. [Read more about enabling network protection](enable-network-protection)

Note

If you set network protection to **Audit only**, blocking is unavailable. Also, you are able to detect and log attempts to access malicious and unwanted websites on Microsoft Edge only.

## Configure web threat protection

The legacy **Web protection** policy in Intune has been deprecated and web threat protection is enabled if [network protection](enable-network-protection) or [Microsoft Defender SmartScreen](/en-us/deployedge/microsoft-edge-policies#smartscreenenabled) is enabled on your devices.
