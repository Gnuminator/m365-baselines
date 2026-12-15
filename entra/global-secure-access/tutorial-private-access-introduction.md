---
source: https://learn.microsoft.com/entra/global-secure-access/tutorial-private-access-introduction
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lYDQQQLTGobDEwrlGuOYzM7S00Y="
last_modified: Sat, 05 Dec 2026 09:51:00 GMT
learn_updated_at: 2026-11-30T23:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/tutorial-private-access-introduction
sha256: df57105a2221de6d2837d2751ec8717ce2fe785c8cb815d5d7df75b2a400c804
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial: Get started with Microsoft Entra Private Access labs - Global Secure Access

This tutorial series offers practical, hands-on experience with Microsoft Entra Private Access, an identity-centric Zero Trust Network Access (ZTNA) solution. Microsoft Entra Private Access delivers granular access to on-premises resources without exposing the broader network, while strengthening access security through modern Microsoft Entra ID controls such as Conditional Access, Continuous Access Evaluation (CAE), Privileged Identity Management (PIM), and more.

In this tutorial, you learn how to:

- Understand what Microsoft Entra Private Access is and how it works
- Review Security Service Edge (SSE) concepts and capabilities
- Navigate the learning progression for the lab series

## How to run the lab exercises

This series is designed to build foundational and advanced skills in Microsoft Entra Private Access. **The exercises assume you've gone in order.** Skipping steps might leave required prerequisites unconfigured. For example, the per-app access segmentation tutorial guides you through creating a specific Enterprise Application for an on-premises resource; however, if the enable Private Access tutorial is skipped, the required traffic forwarding profile might not be enabled, and traffic won't reach the Connector. To ensure successful outcomes, complete the tutorials in the prescribed order.

## Prerequisites

To complete this tutorial series, you need the following:

- Microsoft Entra ID tenant with P1 and either Microsoft Entra Private Access or Microsoft Entra Suite licenses.
- Either Global Admin role or all three of the following roles: Global Secure Access Admin, Security Admin, Application Admin.
- A Windows 11 device (must be Entra joined, hybrid joined, or Entra registered) with internet access.
- A Windows Server 2016 or later to host the Private Network Connector.
- An on-premises resource such as a server for RDP, an internal website, a file share, or similar. The tutorial steps walk through configuring an SMB file share as the resource.

## Learning progression

Each lab builds upon the previous one, following a logical progression:

| Exercise | What you learn |
| --- | --- |
| [Connector setup](tutorial-private-access-connector-setup) | How to set up the Private Network Connector used to broker access to private resources. |
| [Enable traffic forwarding](tutorial-private-access-enable-traffic-forwarding) | How to enable the Private Access traffic forwarding profile, configure the Windows Global Secure Access client, and assign users or groups. |
| [VPN replacement with Quick Access](tutorial-private-access-vpn-replacement) | How to publish broad private network access using Quick Access, including subnets, private DNS, and assignments. |
| [Per-app access segmentation](tutorial-private-access-app-segmentation) | How to transition from broad access to least-privilege per-app enterprise applications using discovery insights, and enforce Conditional Access policies on on-premises apps. |
| [Intelligent Local Access](tutorial-private-access-intelligent-local-access) | How to configure Intelligent Local Access (ILA) to optimize in-office/private network routing and validate traffic behavior. |
