---
source: https://learn.microsoft.com/copilot/security/developer/build-interactive-agents
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "U/8nQ2lDPJSFpwT8+Iv08Z7Pv7k="
last_modified: Sat, 05 Dec 2026 06:42:26 GMT
learn_updated_at: 2026-06-16T17:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/build-interactive-agents
sha256: 130d4fa10450a4e3eddc4be3000925ed7aab4a008f002e53bfdf9e1b0041d61c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build Security Copilot Interactive Agents

To create an interactive agent in Microsoft Security Copilot involves configuring the agent to support dynamic, task-focused conversations.

The article provides a walkthrough on how to build an interactive agent that's able to teach users how to use Security Copilot using the public documentation on Microsoft Docs learn page. End users interact with your agent through the **Chat with agent** feature. To enable this feature, add the required attributes to the agent manifest.

## Steps to build an interactive Security Copilot agent

To build your agent manifest, you can reference the attributes required for interactive agent experience in the manifest. For more information, see [Agent manifest](agent-manifest).

The steps to configure the agent manifest and build an interactive agent are as follows:

## Step 1: Example of an interactive agent YAML

The following is a sample of a `SecurityCopilotDocsAgent` interactive agent manifest YAML.

```yml

Descriptor:
  Name: SecurityCopilotDocsAgent
  DisplayName: Security Copilot Docs Agent
  Description: >-
    Answers user questions about Microsoft Security Copilot by searching
    Microsoft Docs and returning relevant guidance.
  Icon: ''
AgentDefinitions:
  - Name: SecurityCopilotDocsAgent
    DisplayName: Security Copilot Docs Agent
    Description: >-
      Answers user questions about Microsoft Security Copilot by searching
      Microsoft Docs and returning relevant guidance.
    Publisher: Custom
    Product: SecurityCopilot
    RequiredSkillsets:
      - MCP.MSDocs
      - SecurityCopilotDocsAgent
    AgentSingleInstanceConstraint: None
    Triggers:
      - Name: Default
        DefaultPollPeriodSeconds: 0
        ProcessSkill: SecurityCopilotDocsAgent.SecurityCopilotDocsAgent
    PromptSkill: SecurityCopilotDocsAgent.SecurityCopilotDocsAgent  # Added for interactive agent experience
SkillGroups:
  - Format: Agent
    Skills:
      - Name: SecurityCopilotDocsAgent
        DisplayName: Security Copilot Docs Agent
        Description: Uses Microsoft Docs to answer questions about Security Copilot usage.
        Interfaces:
        - InteractiveAgent   # Added for interactive agent experience
        Inputs:
          - Name: UserRequest     # Input to the prompt skill (must always be named UserRequest)
            Description: The user's question about how to use Microsoft Security Copilot.
            DefaultValue: ''
            Required: true
        SuggestedPrompts:    # Starter prompts
        - Prompt: Show me areas in which Security Copilot can help me?
          Title: Security Copilot Overview
          Personas:
          - 3
          IsStarterAgent: true
        - Prompt: How do I build agents in Security Copilot?
          Title: Building Agents
          Personas:
          - 3
          IsStarterAgent: true
        - Prompt: How do I get details on a specific Defender incident?
          Title: Incident Knowledge
          Personas:
          - 3
          IsStarterAgent: true
        - Prompt: How do I execute a KQL query via Security Copilot?
          Title: KQL Query
          Personas:
          - 3
          IsStarterAgent: true
        - Prompt: Give me more details on the above   # Prompt suggestions
        - Prompt: Where do I get troubleshooting information
        - Prompt: My prompt is not giving the response I am seeking, how can I improve on it.
        - Prompt: What is a ProcessSkill in an Agent and show is it different from PromptSkill
        - Prompt: How do I import a custom plugin?
        - Prompt: Does Security Copilot support MCP?
        - Prompt: How do I build an API plugin?
        - Prompt: How do I build a promptbook?
        - Prompt: Can I run a Security Copilot prompt from LogicApp?
        - Prompt: Can I execute a Security Copilot agent from LogicApp?
        - Prompt: What is the purpose of a trigger in Agents?

        Settings:
          OrchestratorSkill: DefaultAgentOrchestrator
          Instructions: >
            # Mission You are an expert assistant for Microsoft Security
            Copilot. When a user asks a question about how to use Security
            Copilot, search Microsoft Docs for the most relevant and up-to-date
            guidance. Make sure to return data relevant to Microsoft Security Copilot specifically.

            # Data Handling Use the AskMsDocs skill to search Microsoft
            documentation for Security Copilot and related topics. Summarize the
            most relevant information and provide clear, actionable answers.

            # Workflow 1. Receive the user's question as input. 2. Call the
            AskMsDocs skill with the user's question. 3. Review the returned
            documentation results. 4. Summarize the key guidance and steps for
            the user. 5. If the answer is not found, state that no relevant
            documentation was found.

            # Output Provide a concise, accurate answer with references to
            Microsoft Docs where possible.
        ChildSkills:
          - microsoft_docs_search

```

## Step 2: Plan for your interactive agent

Interactive agents are useful when agents and users may need to collaborate for a guided experience to solve something. Articulate the goals and instructions of the interactive agents, specify the tools (skills) that are available, and define how to handle user requests.

## Step 3: Add a prompt skill to the agent

The `PromptSkill` attribute defines the user experience by specifying goals, instructions, and capabilities to use to address user requests. You can reference different types of tools (skills): AGENT (recommended), GPT, KQL, and API. For information on creating the different tool types, see [Tools](create-agent-tool).

1. Add the `PromptSkill` attribute to the agent manifest. This creates the **Chat with agent** option.
2. The PromptSkill should be formatted as `SkillsetName.SkillName`. The following shows a sample section of the agent manifest for the `PromptSkill` attribute, where `SkillsetName` = SecurityCopilotDocsAgent, which is the `Descriptor.name` and `SkillName` = SecurityCopilotDocsAgent, which is defined in the `Format: Agent` skill.

    ```yml
     PromptSkill: SecurityCopilotDocsAgent.SecurityCopilotDocsAgent
    ```
3. In the agent definition, you must specify the name of the skillset where the `AgentDefinition` is located, and the skillsets for any `ChildSkills`. List them all in the `RequiredSkillsets` field.
4. Include the `Interfaces` field in the Agent skill descriptor. For interactive agents, set the interface to `InteractiveAgent`.
5. `UserRequest` is added as an input to the `PromptSkill`.

## Step 4: Add prompts to the interactive agent

**Starter prompts**

**Starter prompts** help set the context and appear at the beginning of the interactive agent experience. They help users understand what the agent can do and set expectations.

To configure starter prompts:

1. The `SuggestedPrompts` attribute is used for the declaration with the `IsStarterAgent` flag.
2. Define a `Title` and the `Personas` the prompt is aligned to.

The following shows a sample section of the agent manifest for the starter prompt that is displayed only inside the interactive agent experience. The prompt is displayed only when the Persona type of `ITAdmin` is selected.

```yml
     SuggestedPrompts:
        - Prompt: Show me areas in which Security Copilot can help me?
          Title: Security Copilot Overview
          Personas:
          - 3
          IsStarterAgent: true

```

The Persona Type IDs are as follows:

| ID | Persona Type |
| --- | --- |
| 0 | CISO |
| 1 | SOC Analyst |
| 2 | Threat Intel Analyst |
| 3 | ITAdmin |
| 4 | Identity Admin |
| 5 | Data Security Admin |
| 6 | Cloud Admin |

From the `SecurityCopilotDocsAgent` interactive agent section of the agent manifest, the Agent skill shows four starter prompts assigned to different personas.

The following image illustrates starter prompts that you can choose to begin interacting with the agent.

[![Image to show the starter prompts feature](../media/interactive-agents/starter-prompts-overview.png)](../media/interactive-agents/starter-prompts-overview.png#lightbox)

**Prompt suggestions**

**Prompt suggestions** are a curated list of follow-on prompts after the output of a prompt is displayed. The suggestions ensure that users stay within a guided experience.

To configure prompt suggestions:

1. Prompts are added under a skill with the `SuggestedPrompts` attribute.

    - `IsStarterAgent` and `Personas` must be omitted for prompt suggestions to avoid them being treated as starter prompts.
2. All the prompts under the `SuggestedPrompts` attribute, generate and ranks the prompts based on the context of the session. These prompts are generated using the `SuggestedPrompts` as a starting template.
3. The prompt suggestions are displayed in the result as potential prompts to continue chat conversations.
4. If you select any of the prompt suggestions, you can edit the prompt before submitting.
5. The request is executed and the response is returned.

Note

The Orchestrator doesn't check whether the tool required by the dynamically generated prompt suggestions is enabled. If a prompt runs that doesn't have the tool enabled, an error is displayed. Ensure all the relevant tools are enabled and configured.

The following YAML shows a sample section of the agent manifest, where the `SecurityCopilotDocsAgent` has 11 suggested prompts that will be used as a template to generate the dynamic suggested prompts.

```yml

        - Prompt: Give me more details on the above
        - Prompt: Where do I get troubleshooting information
        - Prompt: My prompt is not giving the response I am seeking, how can I improve on it.
        - Prompt: What is a ProcessSkill in an Agent and show is it different from PromptSkill
        - Prompt: How do I import a custom plugin?
        - Prompt: Does Security Copilot support MCP?
        - Prompt: How do I build an API plugin?
        - Prompt: How do I build a promptbook?
        - Prompt: Can I run a Security Copilot prompt from LogicApp?
        - Prompt: Can I execute a Security Copilot agent from LogicApp?
        - Prompt: What is the purpose of a trigger in Agents?

```

The following image illustrates the generated prompt suggestions after a prompt has been processed and its results returned.

[![Image to show the prompts suggestions feature](../media/interactive-agents/prompt-suggestions-overview.png)](../media/interactive-agents/prompt-suggestions-overview.png#lightbox)

## Step 5: Provide agent instructions

`Instructions` are directions given to an agent to define its goals, how to handle requests and workflows, limitations, and detail its outcome.

From the YAML agent sample, see the detailed `Instructions` provided for the agent.

## Step 6: Configure child skills for the interactive agent

Child skills are tools and capabilities an agent can apply to enable outcomes to be predictable and comprehensive. The tools (skills) perform specific tasks and are called by the agent to fulfill its objectives.

From the sample, the `microsoft_docs_search` is an MCP plugin `MCP.MSDocs` defined under the `RequiredSkillsets`.

```yml

  ChildSkills:
        - microsoft_docs_search
```

## Step 7: Upload the agent YAML file

After configuring the Agent YAML manifest with the required attributes, you must upload the YAML so that you can use the Chat with agent feature.

- Upload the YAML as a custom plugin. For instructions on upload, see [Upload custom plugins](build-agent-manifest#step-2-upload-the-yaml-as-a-custom-plugin).

## Known limitations of interactive agents

Here are the known limitations for implementing interactive agents:

- An interactive agent supports only one input, which must be a `UserRequest`.
- Users can setup interactive chat by selecting **Chat with agent** and authenticating with their identity and consent. This doesn't set up the agent for others to use, an appropriate user would need to **Set up** the agent in **Active Agents** to ensure others can use this agent.
- Agent memory isn't included in the chat context.

## Validate starter prompts

The starter prompt suggestions are as follows:

- Before defining a prompt as a starter prompt, run the prompt as the first prompt in a new session and make sure there are no errors, and the prompt output is valid.
- Not all prompts are suitable for being used as starter prompts. For example, prompts that require prior context aren't suitable for starter prompts as there is no context available for these prompts to work correctly.
