---
source: https://learn.microsoft.com/microsoft-agent-365/overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IZ2NHGGiRItTD1PIYDRhIBjw4L4="
last_modified: Wed, 09 Dec 2026 01:09:02 GMT
learn_updated_at: 2026-12-09T01:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/overview
sha256: eb0c9c012a429d2d0fa97cc3c72b88898c131e4385748b659cf80b46904f47ab
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Agent 365: The observability platform for AI

Microsoft Agent 365 is the observability platform for AI, bringing together agent management, governance, security, and business value measurement to help organizations scale AI with confidence.

It gives you one view of the agents in your organization, including agents from Microsoft and from other providers. Your IT, security, and business teams see the same information, each in the tools they already use.

Agent 365 is built on four pillars: **management**, **governance**, **security**, and **business value**. The following sections explain how its agent capabilities support AI management, AI governance, AI security, and AI business value measurement.

[![Four pillars of Microsoft Agent 365: management, governance, security, and business value.](media/overview/agent-365-four-pillars.png)](media/overview/agent-365-four-pillars.png#lightbox)

## Management

Agent management is central to your overall AI management with Agent 365. Discover agents, review ownership and usage, and manage availability and access from the Microsoft 365 admin center.

The agent registry in the Microsoft 365 admin center lists the agents in your organization. It includes agents from Microsoft, from partners, and from your own teams. For each agent, you can see who owns it, how much people use it, and whether it has any risks.

You can also bring in agents that you built on other platforms. Agent Map shows your agents on a visual map, grouped by the platform you built them on. It helps you quickly spot the agents that need attention.

Learn more: [Manage AI agents in the Microsoft 365 admin center](admin/agent-365-overview), [Agent registry](admin/agent-registry-overview), [Agent map](/en-us/microsoft-365/admin/manage/agent-map?toc=/microsoft-agent-365/toc.json&amp;bc=/microsoft-agent-365/breadcrumb/agent365/toc.json), [Connected platforms](admin/connected-platforms).

## Governance

Agent 365 enables AI governance through clear agent ownership, approval workflows, access controls, policy templates, and activity records.

You review and approve agents before you publish them to your organization, and you decide who can use them. When an agent loses its owner, you can find it and assign a new one.

You control which tools agents can connect to. You can also apply a standard set of policies to each new agent. Microsoft Purview keeps a record of agent activity, so you're ready for audits.

Learn more: [Agent management overview](admin/agent-365-overview), [Policy templates](admin/policy-template).

## Security

Agent 365 enables AI security by bringing together agent risk signals and protections from Microsoft Entra, Microsoft Purview, and Microsoft Defender.

The agent registry shows risk signals from Microsoft Defender, Microsoft Entra, and Microsoft Purview in one place. You can see which agents need attention first.

Microsoft Entra controls what each agent can access. Microsoft Purview helps stop agents from oversharing or leaking sensitive data. Microsoft Defender watches for threats and blocks unsafe or harmful activity.

If an agent looks risky, you can block it right away while your security team investigates.

Learn more: [Use Microsoft Purview for data security and compliance](/en-us/purview/ai-agent-365?toc=/microsoft-agent-365/toc.json&amp;bc=/microsoft-agent-365/breadcrumb/agent365/toc.json), [Enable security for AI agents using Microsoft Defender](/en-us/defender-xdr/security-for-ai/get-started-defender-security-for-ai?toc=/microsoft-agent-365/toc.json&amp;bc=/microsoft-agent-365/breadcrumb/agent365/toc.json).

## Business value

Agent 365 provides insight into AI adoption, usage, and spending so you can evaluate business value and guide investment.

The Agent overview page in the Microsoft 365 admin center shows how many people use agents and how many hours agents run.

Cost management shows how many Copilot Credits your organization uses, broken down by user, group, agent, and service. Copilot Credits are the units your AI usage is billed in. You can set spending limits for groups and users, and see who is getting close to their limit.

These views help you see where AI is used most and decide where to invest next.

Learn more: [Understand usage-based billing and cost management](/en-us/copilot/plan/usage-based-billing-overview-copilot-credits?toc=/microsoft-agent-365/toc.json&amp;bc=/microsoft-agent-365/breadcrumb/agent365/toc.json), [Manage spending policies](/en-us/copilot/implement/usage-based-billing-manage-copilot-credits?toc=/microsoft-agent-365/toc.json&amp;bc=/microsoft-agent-365/breadcrumb/agent365/toc.json), [Preview Agent 365 Business Analytics](/en-us/a365-business-analytics/).

## Agent 365 availability and prerequisites

Microsoft Agent 365 is generally available for the Commercial segment on a per user basis. For more information about the product, see [Microsoft Agent 365, now generally available, expands capabilities and integrations](https://www.microsoft.com/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/). At launch, a set of [partner agents](third-party-agents) are available to deploy directly from the Microsoft 365 admin center.

Microsoft Agent 365 works best when using Microsoft E5 as a pre-requisite. At least one user must be licensed with a [qualifying Microsoft Agent 365 license](https://www.microsoft.com/microsoft-agent-365#plans-and-pricing) to enable Agent 365.

## Plans and licensing

For plans and pricing information, see [Microsoft Agent 365: Plans and pricing](https://www.microsoft.com/microsoft-agent-365#plans-and-pricing). For details on feature availability by plan, see the [Microsoft Agent 365 service description](/en-us/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365?toc=/microsoft-agent-365/toc.json&amp;bc=/microsoft-agent-365/breadcrumb/agent365/toc.json).

Microsoft Agent 365 is licensed on a per-user basis. For details, see [Microsoft Agent 365 Licensing FAQs](https://www.microsoft.com/licensing/faqs/122).
