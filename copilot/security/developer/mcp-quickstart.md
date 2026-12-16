---
source: https://learn.microsoft.com/copilot/security/developer/mcp-quickstart
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ILtkyVN5NB83qoo6d3AvatFNrf4="
last_modified: Sat, 05 Dec 2026 01:03:47 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/mcp-quickstart
sha256: cb610bad121bf6f41eb5075abc86445a865b514c1cb7996ae66e097bb1f88ae8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security Copilot MCP Quickstart

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

In this Quickstart, you learn how to use MCP tools to build Security Copilot agents in VS Code.

You'll complete the following tasks:

- Run the prompt
- Deploy the agent
- Test the agent

## Run the prompt

Run the prompt to deploy the agent to autogenerate an agent YAML.

1. Enter the prompt as follows:

    ```
    Create an agent that generates a comprehensive post incident report from your Defender, Purview and Sentinel incidents. It aggregates incident summaries, detailed insights, entities, alerts, and provides actionable remediation steps.
    ```
2. The MCP tool `start_agent_creation` is invoked. Select **Allow**.

    [![Image to show the agent creation step](../media/start-agent-creation-tool.png)](../media/start-agent-creation-tool.png#lightbox)
3. A second tool is invoked to get the evaluation result. Select **Allow** again, but it might take up to a minute for the evaluation to finish.
4. You can prompt GitHub Copilot with, "Show me the agent YAML" to check for and retrieve the generated YAML.
5. Once GitHub Copilot returns the generated YAML, you can instruct to "Save it to a new .yaml file" so that you can view the created YAML in a file in your VS Code workspace. GitHub Copilot suggests edits to the file as you continue to prompt and iterate on your agent.
6. You can ask GitHub Copilot to refine the definition further, such as to add more tools or to tweak the agent instructions.

## Deploy agent

1. Prompt GitHub Copilot to deploy your agent. Specify either **User** or **Workspace** scope. If you made manual edits to the agent definition, add that yaml file to the chat context first before prompting the deployment.
2. If you deploy to User scope, you can see your agent in custom plugins. If you deploy to Workspace scope, the agent is displayed in the Active agents view. The agent is deployed to Security Copilot standalone.

## Test agent

1. Navigate to menu **Build** in Security Copilot.
2. Select the card **Start from scratch**.

    [![Image of the create agent in Security Copilot](../media/create-agent-scratch-1.png)](../media/create-agent-scratch-1.png#lightbox)
3. Go to the top navigation bar and select the dropdown.

    [![Image of the path to edit agent in Security Copilot](../media/edit-agent.png)](../media/edit-agent.png#lightbox)
4. Search for your agent to edit.
5. The agent details are populated in the agent overview page.
6. Navigate to the **Test** tab and proceed with testing. See [Test agent](test-agent-dev).
