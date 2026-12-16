---
source: https://learn.microsoft.com/copilot/security/developer/build-agent-natural-language
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "kME39ylRn6nxW/Sb+uQ01qMoTJg="
last_modified: Sat, 05 Dec 2026 07:25:08 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/build-agent-natural-language
sha256: d7ddac0e75a20b1c638ce472b1c8fa12b2f99d593f42c9efe1e1eb0c858fba40
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build Security Copilot agents using natural language prompts

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Important

Creating an agent using natural language (NL2Agent) is in Private Preview, but globally available.

Security Copilot provides a simple interface so that you can quickly and easily build agents using natural language. Whether you're triaging phishing alerts, optimizing Conditional Access policies, or automating vulnerability remediation, you can now describe what you want your agent to do and have Security Copilot build the agent for you. Based on your description, Security Copilot then provides tools and instructions, which you can customize to suit your workflow.

Security Copilot will:

- Understand your intent
- Suggest tools and instructions for the agent to use
- Autogenerate the agent YAML file, which can be further customized.

The natural language to agent method offers a quick and intuitive way to begin creating your agent. Once you've assembled most of the core components, you'll transition to the agent builder to complete the process. The agent builder enables you to finalize your agent's configuration, publish it, and run tests. Regardless of which method you use to build your agent, the final output is always an agent definition YAML file.

## Build an agent using natural language

1. Sign in to Security Copilot (https://securitycopilot.microsoft.com).
2. Navigate to **Build**.

    [![Image of the build menu item](../media/home-menu-build.png)](../media/home-menu-build.png#lightbox)
3. From the Build page, you'll see a prompt bar where you can describe what you want your agent to do. You also have suggested prompts to help you get started with building your agent.

    [![Image to enter natural language to build agent](../media/prompt-build-agent.png)](../media/prompt-build-agent.png#lightbox)
4. You can build agents using natural language and answer questions that Security Copilot poses to help you build your agent.
5. If you're satisfied with the agent that Security Copilot created, confirm that you want to proceed. The agent is then created for you. In this example, a Security Event Summarizer agent is being created. You can converse with Security Copilot to customize your agent as needed.

    [![Image of the agent building experience using natural language](../media/prompt-agent-generated.png)](../media/prompt-agent-generated.png#lightbox)
6. Select **View agent configuration** to configure your agent. You'll be taken to the agent builder page where you can continue building your agent. The agent builder helps you tweak all components of the agent such as agent instructions and its associated tools, which are used to autogenerate the agent YAML file.

    [![Image of the agent view configuration in agent builder](../media/view-agent-configuration.png)](../media/view-agent-configuration.png#lightbox)
