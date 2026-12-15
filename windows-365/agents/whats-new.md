---
source: https://learn.microsoft.com/windows-365/agents/whats-new
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gyGhbyDeiJgwz8x4Jai9zrvBlH0="
last_modified: Fri, 04 Dec 2026 04:48:17 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/whats-new
sha256: 12949b92e6987e9b81822a8b680558d1819da245441fc2a1c827be5aaf7e26ed
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What's new in Windows 365 for Agents

Learn what new features are available in Windows 365 for Agents.

Note

Each monthly update might take up to a week to roll out to all customers.

## Week of November 16, 2026

### Windows 365 for Agents through Agent 365 is now billed in Copilot Credits

Windows 365 for Agents through Agent 365 now consumes Copilot Credits for new customers instead of pay-as-you-go billing in dollars. IT administrators can fund Windows 365 for Agents from the same Copilot Credits budgets they already manage other AI and agent services. New customers will now be billed in Copilot Credits. Existing customers have the option to migrate to Copilot Credits or continue using existing billing plans. For more information, see [Set up billing for Windows 365 for Agents](/en-us/windows-365/agents/billing-w365a).

### On-premises app access for agent users (preview)

Agent users on Windows 365 for Agents Cloud PCs can now securely access on-premises apps, including legacy apps that don't have APIs. This capability is in preview. It uses the Global Secure Access client, deployed through Microsoft Intune, for network connectivity and Microsoft Entra for Kerberos-based authentication, so a cloud-only agent identity can sign in to line-of-business apps in your network. Administrators set up Global Secure Access, Microsoft Entra Private Access, and a hybrid group that includes the agent user. For more information, see [On-premises resource access for agent users with Microsoft Entra Kerberos (Preview)](/en-us/windows-365/agents/onpremise-access-agents).

### License and utilization report for Windows 365 for Agents (Public Preview)

The License and utilization report now includes Windows 365 for Agents in public preview. Windows 365 for Agents is based on consumption and has no license type, so the report shows session utilization hours instead of license counts. IT administrators can view session utilization hours as a trend and as a total over a selectable period of up to 180 days, and group the data by user type, pool name, or username to spot underutilization or overutilization. For more information, see [License and utilization report](/en-us/windows-365/enterprise/license-utilization).

### Single scroll view now available in provisioning policies for agents

IT admins can now create provisioning policies using a single scroll view rather than a tabbed view for Windows 365 for agents.

For more information, see [Create a provisioning policy for Windows 365 for Agents](/en-us/windows-365/agents/create-provisioning-policy-agents).

## Week of August 24, 2026

### Secure baseline for Windows 365 for Agents

A dedicated security baseline for Windows 365 for Agents is now generally available in Microsoft Intune. Administrators can apply Microsoft-recommended security configurations to agent Cloud PCs, helping establish a consistent security posture and protect agent workloads from common security risks. For more information, see [Windows 365 for Agents Security Baseline](/en-us/windows-365/agents/windows365foragentssecuritybaseline).

## Week of August 3, 2026

### Device grouping and Intune Autopilot device preparation profiles for Cloud PC agent pools (preview)

Windows 365 for Agents Cloud PC agent pools now support linking either a Microsoft Entra group or a Microsoft Intune Autopilot device preparation profile. This enables IT administrators to manage Cloud PC agent pools at scale by providing a way to target security and compliance policies, deploy required applications, and maintain consistent configurations across Cloud PCs for Agents using existing Intune workflows. For more information, see [Cloud PC agent pool device grouping and preparation](device-grouping-preparation).

## Week of June 1, 2026

### Windows 365 for Agents now generally available

Windows 365 for Agents is now generally available, delivering a purpose-built Cloud PC solution for agentic workloads. This offering enables agent users to check out, sign in to, and complete tasks on managed Cloud PCs, with access and permissions managed through Agent 365. By providing secure, scalable environments for automated and assisted workflows, organizations can better support agent-driven operations. For more information, see [Windows 365 for Agents](./).

### Conditional access for agent users with device compliance

Windows 365 now integrates with Microsoft Entra Conditional Access for agent users, enabling admins to enforce device compliance before allowing access. Agents connecting from non-compliant Cloud PCs are blocked from accessing resources or executing tasks. This capability strengthens security by ensuring agent operations occur only on compliant devices. For more information, see [Identity Security Overview](identity-security).
