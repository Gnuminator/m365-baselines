---
source: https://learn.microsoft.com/copilot/security/developer/agent-standalone-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "MMigm7Md9KDovdgaQM7reu93rcU="
last_modified: Sat, 05 Dec 2026 12:00:48 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/agent-standalone-overview
sha256: ce65aeb7ba17a04f4a238e8f9f9b2f1405dcc165d3200e29ba18ef9c76bb5e44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build Security Copilot agents in the standalone experience

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Developers can extend the capabilities of Microsoft Security Copilot through agents. By leveraging AI-driven automation, you can build specialized agents tailored to meet specific security and operational requirements of your organization. These agents can integrate with various security workflows, helping organizations maintain proactive and adaptive security postures.

Agents can be created, tested, and deployed to Active agents on Security Copilot using the Security Copilot standalone experience. You can quickly experiment with agent behavior and tool integrations for agent deployment.

The sections provide guidance to get started using the Security Copilot standalone experience to build, test, and publish agents to Security Copilot. The agent development experience gives you the flexibility to customize agents to fit your security workflows while ensuring you maintain full control over their capabilities and behavior.

## Before you begin

Planning is an important first step to clearly define what you want the security agent to do. This involves deciding on the specific tasks and capabilities the agent will perform. For guidance on planning and understanding use cases, see [Planning Guide](planning-guide).

## Navigate to Build in Security Copilot

Creating an agent workflow generates a manifest file that is published to the Security Copilot platform. The first step in the workflow is to define the agent, including agent instructions and its associated tools, which are used to generate the Agent YAML file. For reference on the manifest schema, see [Manifest](agent-manifest).

Follow the steps to create an agent:

1. Sign in to Security Copilot (https://securitycopilot.microsoft.com).
2. Navigate to **Build**.

[![Image of the Build agents menu in Security Copilot](../media/build-home-page.png)](../media/build-home-page.png#lightbox)

## Choose the standalone experience

You can choose from the following experiences to build your custom agent.

| Feature | Description |
| --- | --- |
| **[Create an agent using natural language (NL2Agent)](build-agent-natural-language)** | Build agents simply by describing what you want in natural language. |
| **[Create agent from scratch using agent builder](create-agent-dev)** | Use the agent builder form in Security Copilot to configure agents from scratch. |
| **[Upload a YAML manifest](build-agent-yaml-file)** | Upload an agent YAML file that is generated elsewhere. |

If you would like to build your custom agent using MCP tools, see [MCP](mcp-overview).
