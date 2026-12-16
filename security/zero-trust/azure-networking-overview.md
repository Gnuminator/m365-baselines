---
source: https://learn.microsoft.com/security/zero-trust/azure-networking-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rPy3zj5Mx+4tY3WI0bz4FETDUV4="
last_modified: Fri, 04 Dec 2026 08:56:08 GMT
learn_updated_at: 2026-11-03T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/azure-networking-overview
sha256: a0217f445ef2e266d63486a1ef087824f32d23158f097f78378a78eaa4a88d94
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How do I apply Zero Trust principles to Azure networking?

This series of articles help you apply the [principles of Zero Trust](zero-trust-overview) to your networking infrastructure in Microsoft Azure based on a multi-disciplinary approach. Zero Trust is a security strategy. It isn't a product or a service, but an approach in designing and implementing the following set of security principles:

- Verify explicitly
- Use least privileged access
- Assume breach

Implementing the Zero Trust mindset to "assume breach, never trust, always verify" requires changes to cloud networking infrastructure, deployment strategy, and implementation.

The following articles show you how to apply Zero Trust approach to networking for commonly deployed Azure infrastructure services:

- [Encryption](azure-networking-encryption)
- [Segmentation](azure-networking-segmentation)
- [Gain visibility into your network traffic](azure-networking-visibility)
- [Discontinue legacy network security technology](azure-networking-legacy)

Important

This Zero Trust guidance describes how to use and configure several security solutions and features available on Azure for a reference architecture. Several other resources also provide security guidance for these solutions and features, including:

- [Microsoft Cloud Security Benchmark](/en-us/security/benchmark/azure/introduction)
- [Microsoft Cloud Security Baseline](/en-us/security/benchmark/azure/security-baselines-overview)

To describe how to apply a Zero Trust approach, this guidance targets a common pattern used in production by many organizations: a virtual-machine-based application hosted in a VNet (and IaaS application). This is a common pattern for organizations migrating on-premises applications to Azure, which is sometimes referred to as "lift-and-shift."

## Threat Protection with Microsoft Defender for Cloud

For the **Assume breach** Zero Trust principle for Azure networking, Microsoft Defender for Cloud is an extended detection and response (XDR) solution that automatically collects, correlates, and analyzes signal, threat, and alert data from across your environment. Defender for Cloud is intended to be used together with Microsoft Defender XDR to provide a greater breadth of correlated protection of your environment, as shown in the following diagram.

[![Diagram of the logical architecture of Microsoft Defender for Cloud and Microsoft Defender XDR that provides threat protection for Azure networking.](media/azure-infra-overview/azure-infra-overview-threat-protection.svg)](media/azure-infra-overview/azure-infra-overview-threat-protection.svg#lightbox)

In the diagram:

- Defender for Cloud is enabled for a management group that includes multiple Azure subscriptions.
- Microsoft Defender XDR is enabled for Microsoft 365 apps and data, SaaS apps that are integrated with Microsoft Entra ID, and on-premises Active Directory Domain Services (AD DS) servers.

For more information about configuring management groups and enabling Defender for Cloud, see:

- [Organize subscriptions into management groups and assign roles to users](/en-us/azure/defender-for-cloud/management-groups-roles)
- [Enable Defender for Cloud on all subscriptions in a management group](/en-us/azure/defender-for-cloud/onboard-management-group)
