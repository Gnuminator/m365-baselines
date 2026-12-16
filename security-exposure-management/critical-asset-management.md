---
source: https://learn.microsoft.com/security-exposure-management/critical-asset-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jcbupT69Km1z3aXQbBIKLpEMu9A="
last_modified: Fri, 04 Dec 2026 08:03:35 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/critical-asset-management
sha256: 159dbd71ca24d2e9713e78c87936ba1908b2a4110e15bf35dd4f396b7ca6059a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of critical asset management in Microsoft Security Exposure Management - Microsoft Security Exposure Management

[Microsoft Security Exposure Management](microsoft-security-exposure-management) streamlines the identification and prioritization of business-critical assets across all domains including devices, identities, and cloud resources, enabling risk-managers and SOC teams to focus efforts where they matter most and reduce overall attack surface risk. With the integration of Defender for Cloud in the Defender portal, asset classification now covers the unified inventory spanning endpoints, cloud environments, and external attack surfaces. Asset classification is driven by proprietary classifiers, which can be fine-tuned manually to reflect organizational context. This article details the underlying mechanisms used for identifying and classifying assets within the Critical Assets Protection framework.

- Microsoft Defender automatically detects and categorizes critical assets, streamlining identification and enabling immediate protection.
- Your security team can prioritize security investigations, posture recommendations, and remediation steps to focus on critical assets and systems first.

Tip

If you arrived here from an alert or incident investigation in Microsoft Defender XDR, critical asset information tells you whether the affected device, identity, or cloud resource is classified as business-critical. Assets marked as critical appear with a crown indicator in the Defender portal. To view or adjust classifications, go to **Exposure management** &gt; **Critical assets** in the [Microsoft Defender portal](https://security.microsoft.com). To manage classifications, see [Review and classify critical assets](classify-critical-assets). If you manage cloud assets in Microsoft Defender for Cloud, see [Critical assets protection in Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/critical-assets-protection).

## Predefined classifications

Security Exposure Management provides an out-of-the-box catalog of predefined critical asset classifications for assets that include devices, identities, and cloud resources across the unified inventory. Predefined classifications include:

- Critical cyber-security assets such as file servers and domain controllers
- Databases with sensitive data
- Identity groups such as Power Users
- User roles like Privileged Role Administrator
- Cloud resources from Azure, AWS, and GCP environments
- External assets discovered through third-party integrations

In addition, you can create custom critical assets to prioritize what your organization considers to be critical when assessing exposure and risk across all asset types in the unified inventory.

## Identifying critical assets

Critical assets can be identified in different ways:

- **Automatically:** The solution employs advanced analytics to automatically identify critical assets within your organization, in line with predefined classifications. This streamlines the identification process, enabling you to pinpoint assets that require heightened protection and immediate attention.
- **With custom queries:** Writing custom queries allows you to pinpoint your organization's "crown jewels" based on your unique criteria. With granular control, you can ensure that you can focus your security efforts precisely where they're needed.
- **Manually:**
    - Review assets in the [device inventory](/en-us/defender-endpoint/machines-view-overview) sorted by criticality level, and identify assets that require attention.
    - Review and approve assets classified automatically but with lower confidence.

## Classifying assets

After business critical assets are defined and identified, asset criticality appears with your asset information. Asset criticality is integrated into other experiences in the Defender portal, such as in advanced hunting, the device inventory, and in attack paths that involve critical assets.

For example, in the **Device Inventory**, a criticality level is shown.

[![Screenshot of the Device inventory window. The image includes an emphasis on the criticality level section.](media/critical-asset-management/device-inventory-criticality-level.png)](media/critical-asset-management/device-inventory-criticality-level.png#lightbox)

In another example, on the [**Attack surface map**](enterprise-exposure-map), as you look for exposure to threats and identify choke points, the halo color surrounding the asset icon, and the crown indicator, visually indicate the high criticality level.

[![Screenshot of an asset viewed in the exposure map in the context of other connections. Two devices on the map show high critical levels.](media/critical-asset-management/attack-surface-exposure-map.png)](media/critical-asset-management/attack-surface-exposure-map.png#lightbox)

## Working with asset classifications

You can create custom asset classifications, add assets manually, modify criticality levels, and edit or turn off custom classifications. Third-party connector data can also trigger automatic critical asset tagging. For step-by-step instructions, see [Review and classify critical assets](classify-critical-assets).

## Reviewing critical assets

The critical asset classification logic uses asset behavior from Microsoft Defender workloads, cloud environments (Azure, AWS, GCP), and third-party integrations. With the integration of Defender for Cloud in the Defender portal, this now includes assets from the unified inventory across all domains. To implement different logic, turn off the rule and create a custom rule suited to your scenarios.

Some assets that match a classification might not meet the criticality threshold. For example, an asset might be a domain controller or a cloud resource, but it might not be deemed critical for your business. Use the asset review feature to add these assets to your defined classification. This feature allows you to include assets based on your organization's specific criticality criteria across the entire unified asset inventory, ensuring all critical assets across devices, identities, and cloud resources are properly managed in one place.

## Critical Asset Protection initiative

The Critical Asset Protection initiative helps prioritize business-critical systems and assets, focusing SOC team efforts on enhancing resiliency, monitoring, and incident response. This initiative is available in the Initiatives section of Exposure Insights in the Microsoft Defender portal.

- The initiative continuously monitors the security resilience of your critical assets, providing real-time insights into the effectiveness of your protection measures. Use the initiative score to compare the security resilience of critical assets across different environments, helping you identify areas that require more focus and improvement.
- The initiative provides visibility into all critical assets within your organization, identifies potential gaps in critical asset discovery, and fine-tunes your classifications accordingly. The initiative consolidates information about critical assets and their security resilience into a single view. This comprehensive report enables you to make informed decisions and take proactive measures to safeguard your critical assets.
