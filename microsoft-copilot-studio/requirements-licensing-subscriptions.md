---
source: https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-subscriptions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kgEiaCSL1RHFzhz3/KHt4ZhyLtI="
last_modified: Fri, 04 Dec 2026 02:38:13 GMT
learn_updated_at: 2026-10-27T19:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing-subscriptions
sha256: d6e34e3e1ce8526ee5d50dbe8cbc8475ac6f6a93a5e7ed1882f7a3d1ae825e1f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get access to Copilot Studio - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Important

This article includes information about *Azure Bot Service skills*, a code-based way to extend the capabilities of an agent in the standard harness. Azure Bot Service skills are different from:

- *Agent skills*, instruction-based skills that you add to agents powered by the GitHub Copilot or Customer Conversation harness. Learn more in [Skills overview for agents](agents-experience/skills-overview).
- *Plugin skills*, a capability that a Microsoft Copilot plugin can include. Learn more in [Skills as plugin capabilities](/en-us/microsoft-365/copilot/extensibility/plugin-type-skills).

This article provides information about Copilot Studio licensing and the free trial.

Important

- For the most complete and up-to-date Copilot Studio licensing and billing information, refer to the [Microsoft Copilot Studio Licensing Guide](https://go.microsoft.com/fwlink/?linkid=2320995).
- For the most complete and up-to-date Copilot Credits licensing and billing information, refer to the [Copilot Credits Guide](https://go.microsoft.com/fwlink/?linkid=2368800).
- Forecast your [agent's Copilot Credits](agent-usage-estimator) volume using the [Microsoft Copilot Studio agent usage estimator](https://microsoft.github.io/copilot-studio-estimator/). Create estimates and potential consumption impacts by selecting from agent type, traffic, orchestration, knowledge, and tools.

If you already have licenses or you're an administrator, see the [Assign licenses and manage access to Copilot Studio](requirements-licensing) article.

Copilot Studio is [available in the US Government Community Cloud (GCC) plan](requirements-licensing-gcc).

First, [sign up for Copilot Studio](https://copilotstudio.microsoft.com). For more information and to request assistance, visit the [Microsoft Copilot Studio Community](https://powerusers.microsoft.com/t5/Power-Virtual-Agents-Community/ct-p/PVACommunity).

## Prerequisites

Copilot Studio requires a modern web browser, kept up to date, such as:

- Microsoft Edge version 122 or more recent
- Chrome version 122 or more recent
- Firefox version 127 or more recent
- Safari version 17 or more recent

## Sign up for a Copilot Studio trial

You can sign up for Copilot Studio as an individual. After you finish the sign-up process, your free trial for Copilot Studio starts. You see notifications and receive emails to inform you about the trial expiry. When the trial expires, you can extend it by 30 days.

Your agent continues to work for up to 90 days after your trial expires, so you don't have to worry about extending at the exact time of expiry.

Note

The trial license gives you access to Copilot Studio to create agents. You can test your agents using the test chat panel. However, you can't publish the agent.

1. Go to the [sign-up page](https://go.microsoft.com/fwlink/?LinkId=2107702).
2. Enter your email address and select **Next**.
3. Follow the instructions. After you complete the process, you can use Copilot Studio to [create agents](fundamentals-get-started).

Note

If you have trouble signing up for the trial, check the following common issues:

- Rejected email address: This problem might happen if you used a personal email address for the trial. Instead, use a work or school account.
- Received a message that your sign-up couldn't be completed: This problem likely means your organization's IT administrator disabled the self-service sign-up for Copilot Studio. To finish signing up, contact your IT administrator and ask them to follow the instructions to [enable sign-up](requirements-licensing#trial-plans).

## Standalone Copilot Studio subscription

The standalone Copilot Studio subscription allows you to build agents on any supported channel and connect to any data by using premium connectors.

You can get a standalone Copilot Studio subscription from the Microsoft 365 admin center. For more information, see [Assign licenses and manage access to Copilot Studio](requirements-licensing).

## Copilot Studio for Microsoft Teams plan

The Copilot Studio for Teams plan, part of select Microsoft 365 subscriptions, lets you build agents that use classic orchestration and publish them to Teams. These agents can use data stored in Microsoft Dataverse for Teams or many other sources, by using [Power Automate flows](/en-us/power-automate/overview-cloud).

A subset of the capabilities available in Copilot Studio are available as part of select Microsoft 365 subscriptions with Microsoft Power Platform and Teams capabilities. This plan excludes plans for US government environments (GCC, GCC High, and DoD), EDU A1, and SUB SKUs.

The following table compares key capabilities in the Copilot Studio for Teams plan, available in select Microsoft 365 subscriptions, against the standalone Copilot Studio subscription. For a full, comparative list, see the [Microsoft Power Platform Licensing Guide](https://go.microsoft.com/fwlink/?linkid=2085130).

Also see [Quotas and limits](requirements-quotas) for other capacity considerations.

| Capability | Teams plan in select Microsoft 365 subscriptions | Standalone Copilot Studio subscription |
| --- | --- | --- |
| Generative orchestration | Not available | [Orchestrate agent behavior with generative AI](advanced-generative-actions) |
| Deploy agents to channels | [Publish to Teams](publication-add-bot-to-microsoft-teams) | [Any channel supported by Copilot Studio](publication-fundamentals-publish-channels) |
| Power Platform connectors | Not available | [Premium connector tools in Copilot Studio](/en-us/connectors/connector-reference/connector-reference-premium-connectors) |
| Power Platform environment types supported | Dataverse for Teams | Any |
| Flows (automated, instant, scheduled) | Use [Power Automate cloud flows](/en-us/power-automate/overview-cloud) in topics | [Create a flow](advanced-flow-create) |
| Web security | [Secure access enabled by default, can't generate secrets to enable secure access](configure-web-security) | [Can generate secrets and turn on or off secure access by the agent author](configure-web-security) |
| Create and edit with Copilot | Not available | [Can create and iterate on topics by describing what you want, then AI builds it](nlu-authoring) |
| Use Azure Bot Service skills | Not available | [Can extend Copilot Studio agents with Azure Bot Service skills](advanced-use-skills) |
| Use a Copilot Studio classic chatbot as an Azure Bot Service skill | Not available | [Use a classic chatbot as an Azure Bot Service skill in a Bot Framework bot](advanced-use-pva-as-a-skill) |
| Hand off agent conversation to a live representative | Not available | [Hand off to a live agent](advanced-hand-off) |

To access the full range of Copilot Studio capabilities, upgrade your plan to a standalone Copilot Studio subscription.

After you upgrade your license, you can continue using the same agent in the same environment. Capabilities that require a standalone license are now available. These capabilities might include [billed sessions that require Copilot Studio capacity](requirements-messages-management).

## Other subscriptions that include Copilot Studio

Digital Messaging and Chat add-ons for Dynamics 365 Customer Service include entitlements for Copilot Studio. Learn more in the [Dynamics 365 Licensing Guide](https://go.microsoft.com/fwlink/?LinkId=866544&amp;usg=AOvVaw31TJQMIji481LIHcfzy3Qw).
