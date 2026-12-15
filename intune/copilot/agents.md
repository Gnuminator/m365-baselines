---
source: https://learn.microsoft.com/intune/copilot/agents
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Hv+E+yc4XBtL0V563VNZ4ntD/H8="
last_modified: Fri, 04 Dec 2026 02:41:00 GMT
learn_updated_at: 2026-12-01T18:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/copilot/agents/
sha256: af87f2fa2fd2f1b3bd1a7c092c89b12b96af5c7d807d8cb8502735e0cc2be720
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security Copilot Agents in Intune - Microsoft Intune

Security Copilot agents in Intune are AI-powered assistants that enhance enterprise security. They automate tasks for endpoint protection, identity management, threat intelligence, and device configuration. They help IT teams quickly address vulnerabilities, policy gaps, and emerging threats.

Agents are built on Microsoft Security Copilot's generative AI and automation capabilities. They observe, reason, and act with oversight and review from your administrators. Each agent is tailored to a specific use case, operates within the Intune admin center, and uses role-based access controls.

## Available agents

Microsoft Intune includes specialized Security Copilot agents, each designed for a specific security scenario. The following agents are available:

#### Vulnerability Remediation Agent

![](icons/vulnerability-remediation-agent.svg)

>
> The *Vulnerability Remediation Agent* uses Defender data to monitor vulnerabilities and prioritize remediation with AI-driven risk assessments.

## Getting started with agents

### Prerequisites

Before you begin, make sure you have:

- [Security compute units (SCU)](/en-us/copilot/security/manage-usage) available
- Reviewed the [Privacy and data security in Microsoft Security Copilot](/en-us/copilot/security/privacy-data-security) to understand how your data is handled.

### Setup process

1. Enable Security Copilot using the [Security Copilot setup guide](/en-us/copilot/security/get-started-security-copilot).
2. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) using the least privileged role required for the agent you want to configure.
3. Browse to **Agents** and select **View details** for the agent you want to configure.

[![Screenshot of the security copilot feature in the Intune admin center.](media/index/security-copilot-agents.png)](media/index/security-copilot-agents.png#lightbox)

## Agents in the Microsoft ecosystem

While this article focuses on Intune agents, similar agents are available across other Microsoft security products. For more information, see:

- [Microsoft Entra](/en-us/entra/security-copilot/entra-agents)
- [Microsoft Defender](/en-us/defender-xdr/security-copilot-agents-defender)
- [Microsoft Purview](/en-us/purview/copilot-in-purview-agents)
