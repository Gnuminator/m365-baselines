---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-agent-status
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cUHpd6bQ+G2EJKS8Rfc114aY6Oc="
last_modified: Fri, 04 Dec 2026 11:27:19 GMT
learn_updated_at: 2026-11-18T19:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-agent-status
sha256: 0671c9516a6de4060ce9457fd1926ad3cf1b353635447b89a9e2c04d6579766d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Review agent readiness and status in Microsoft Copilot Studio (Microsoft Copilot) - Microsoft Copilot Studio

As you build an agent powered by the Microsoft Copilot harness, the **Review** entry point gives you a single place to see issues that affect your agent's readiness, governance, and security. It surfaces problems caused by data policies, [Advanced Connector Policies](/en-us/power-platform/admin/advanced-connector-policies), and other organizational controls, so you can find and resolve them before they block publishing.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](billing-credit-overview).

The Review panel helps you quickly understand:

- Whether your agent is blocked or ready to publish
- How you can improve your agent's readiness
- What's causing an issue, and what to do about it
- When an organization policy is the source of a restriction

Note

The Review panel doesn't replace admin-level governance or compliance reporting. Some detailed diagnostics might still be available in other experiences, such as the Power Platform admin center.

The **Review** icon ![](media/authoring-agent-status/stethoscope-icon.png) appears in the top menu bar. It's always visible while you build your agent, and the icon shows the number of outstanding issues.

[![Screenshot of the Review icon with a badge of 4 and the open Review panel showing warnings.](media/authoring-agent-status/review-panel.png)](media/authoring-agent-status/review-panel.png#lightbox)

## Severity levels

The **Review** panel groups issues by severity:

| Severity | Description |
| --- | --- |
| Blocking | Issues that prevent you from publishing the agent |
| Warning | Issues that don't block publishing but might affect the agent's behavior or compliance |

Your agent is ready to publish when it has no blocking issues. Warnings don't stop publishing, but review them to understand how they might affect your agent. Learn more in [Publish an agent](publication-publish-agent).

The **Review** panel lists issues ordered by severity: **Blocking** issues first, followed by **Warnings**. Each issue shows a short title, a one-line explanation, and a call to action, such as **Update settings** or **Contact admin**, that takes you to where you can resolve it.

The **Review** panel can surface issues such as:

- A data policy blocks a tool, connector, or knowledge source your agent uses.
- Sign-in isn't required, so anyone with the link can use the agent.
- No channel is configured, so people need another entry point to use the agent once it's published.
- The agent uses an experimental or preview model, which hasn't completed full testing.

If your organization configured a contact or help link for policy-related errors, that guidance appears alongside blocked items and in the **Review** panel. If your organization hasn't configured this guidance, a default message appears instead. Admins can configure the contact email and a **Learn more** link for data policy errors as described in [Add and update the "Learn more" and admin contact email links](../admin-data-loss-prevention#add-and-update-the-learn-more-and-admin-contact-email-links).

## Blocked tools, connectors, models, and skills

When a data policy or Advanced Connector Policy blocks a tool, connector, AI model, or skill, that item appears disabled wherever you'd normally select it, such as the tools list, model list, or skills list. Hover over the cross ![](media/tools/cross-icon.png) icon next to the disabled item to see why it's blocked.

[![Screenshot of an agent configuration pane with the Tools section highlighted and a tooltip stating the item is blocked by the organization's data loss prevention policy.](media/authoring-agent-status/blocked-tools.png)](media/authoring-agent-status/blocked-tools.png#lightbox)

Learn more about configuring data policies that affect what's available to makers in [Configure data policies for agents](/en-us/microsoft-copilot-studio/admin-data-loss-prevention).

## Related information

- [Agents overview](overview)
- [Publish an agent](publication-publish-agent)
- [About agent evaluation](../analytics-agent-evaluation-intro)
