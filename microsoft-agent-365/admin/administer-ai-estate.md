---
source: https://learn.microsoft.com/microsoft-agent-365/admin/administer-ai-estate
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "D65zDN0MTcuOLm3At+LrNp3sgzc="
last_modified: Fri, 04 Dec 2026 11:27:02 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/admin/administer-ai-estate
sha256: c48acac45d35b377a0c070bfb23860243d7ebe8b08e66fcda5d20f701a1b1b04
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Administer your AI estate with Microsoft Agent 365

**Microsoft Agent 365** is an administration solution that provides AI administrators with natural-language and programmatic ways to discover, understand, and govern their organization's AI estate.

Agent 365 administrative capabilities are available through several experiences, each providing a different entry point into Agent 365 administration. Understanding these experiences helps you choose the one that best fits your workflow.

## Administrative experiences

Depending on how you work, you can access Agent 365 administrative capabilities in three ways:

| **Experience** | **Use it when you want to** |
| --- | --- |
| **Agent 365 Admin Plugin for Copilot (preview)** | Use Copilot to investigate and complete administrative tasks across your AI estate |
| **Agent 365 Admin MCP server** | Connect an MCP-compatible client or agent to Agent 365 administrative capabilities (**Not available yet**) |
| **Copilot in Microsoft 365 admin center** | Get AI assistance while working directly in the Microsoft 365 admin center (**Not available yet**) |

These experiences provide different entry points into Agent 365 administration. Choose the experience that best fits your workflow.

## Agent 365 Admin Plugin in Copilot

Important

- This is a preview feature.
- Preview features aren't meant for production use and might have restricted functionality. These features are subject to [supplemental terms of use](/en-us/legal/microsoft-365/supplemental-terms), and are available before an official release so that customers can get early access and provide feedback.

The **Agent 365 Admin Plugin for Copilot (preview)** brings Agent 365 administrative capabilities directly into Copilot Chat and Cowork. Instead of navigating between administrative pages and translating a goal into a series of individual operations, you describe the outcome that you want to achieve.

Cowork can use Agent 365 capabilities to help investigate the issue, develop a plan, request approval when required, perform supported operations, and verify the outcome. The Agent 365 Admin Plugin is designed around completing an **administrative intent**, rather than requiring you to specify each individual command.

### Deploy the Agent 365 Admin plugin

Before you can use Agent 365 Admin in Cowork, you need access to the plugin. Your organization's administrator can make the Agent 365 Admin plugin available through Microsoft 365 Admin Center.

The administrator can deploy the plugin across the organization or to selected groups. When the administrator deploys the plugin, targeted users can access it in Cowork.

![Screenshot of Microsoft 365 admin center showing the deployment of the Agent 365 Admin Plugin](media/deploy-agent-365-admin-plugin.png)

### Set up the Agent 365 Admin plugin in Copilot

To start using the Agent 365 Admin plugin:

1. Open **Copilot**.
2. Open the plugin browsing or customization experience.
3. Find **Agent 365 Admin (Preview)**.
4. Open the plugin to review its capabilities.
5. Add or enable the plugin.
6. If prompted, sign in to connect the required services.
7. Start a conversation and describe the administrative task you want to complete.

Copilot plugins can include skills and remote MCP server connections. Available plugins surface through the Copilot plugin experience.

### Example prompts

Try requests such as:

- Give me an overview of agents in my tenant.
- Give me my agent governance summary.
- Show me the agents in my organization.
- Show me pending agent requests.
- Find agents that don't have an owner.
- Find agents that might require administrator attention.
- Show me a summary of Tools in my organization.
- Show me pending Tools requests.
- What tools are used by agent named “My Sales Agent”?
- What are the agents using the WorkIQ tool?
- Show me agents owned by user Sam Centrell.
- Show me the MCP servers in my org and its dependencies.
