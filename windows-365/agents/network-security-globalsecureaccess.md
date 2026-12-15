---
source: https://learn.microsoft.com/windows-365/agents/network-security-globalsecureaccess
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "90lXyQhCdYj39AWPobtdDrVRwsU="
last_modified: Sat, 05 Dec 2026 08:15:48 GMT
learn_updated_at: 2026-06-24T21:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/network-security-globalsecureaccess
sha256: ab856b94f9ed7c4460d333374b981835bc1f3032a76793b61751365bdebf9076
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Network security with Global Secure Access (GSA)

[Global Secure Access](/en-us/entra/global-secure-access/) (GSA) delivers a consistent, identity-driven network security foundation for Windows 365 for agents. Administrators configure traffic routing profiles in Microsoft Entra to direct internet traffic through GSA. These profiles define how traffic is segmented and secured, enabling organizations to apply unified network policies using familiar identity constructs such as Conditional Access.

The GSA client can be deployed to Windows 365 for Agents Cloud PCs through Microsoft Intune. After the agent user signs in with its Microsoft Entra identity, the GSA client activates automatically on the device. This ensures that traffic routing and security controls are applied without requiring additional end-user setup, enabling a seamless and consistent experience across environments.

GSA monitors and enforces policy across all outbound traffic from the Cloud PC. The internet traffic flows through the internet access profile. This approach allows organizations to apply web content filtering, URL-based controls, and threat protection policies inline, helping to reduce exposure to malicious destinations and enforce acceptable use policies.

In addition to traffic control, GSA provides [visibility into network activity](/en-us/entra/global-secure-access/how-to-view-traffic-logs) and helps protect against common risks such as data exfiltration and unsafe access patterns. By integrating traffic signals with identity and device context, GSA enables organizations to extend Zero Trust principles to network traffic for agent workloads, providing both protection and insights without adding operational complexity.

## Get started

1. **Set up profiles in GSA for securing internet access for agents:** This defines what traffic gets captured from the W365A device and routed to GSA for policy enforcement. Learn more: [How to manage the Internet Access profile - Global Secure Access | Microsoft Learn](/en-us/entra/global-secure-access/how-to-manage-internet-access-profile).
2. **Create filtering policies:** These policies define what traffic is allowed or denied in the network

    - **Configure web filtering**: [How to configure Global Secure Access web content filtering - Global Secure Access | Microsoft Learn](/en-us/entra/global-secure-access/how-to-configure-web-content-filtering?tabs=microsoft-entra-admin-center)
    - Configure threat intel: [How to configure Global Secure Access threat intelligence - Global Secure Access | Microsoft Learn](/en-us/entra/global-secure-access/how-to-configure-threat-intelligence)
    - **Configure content filtering**: [Create content policies for network content filtering - Global Secure Access | Microsoft Learn](/en-us/entra/global-secure-access/how-to-network-content-filtering)
3. **Install the GSA Client on the W365A device:** This is to install the GSA client that lives on the machine and intercepts all agent user traffic for policy enforcement by GSA service: [Install the Global Secure Access Client for Windows - Global Secure Access | Microsoft Learn](/en-us/entra/global-secure-access/how-to-install-windows-client)
