---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-reasoning-models
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OP/P68rFRiVG+kl9+sJmFfzPMj4="
last_modified: Sat, 05 Dec 2026 03:30:43 GMT
learn_updated_at: 2026-11-25T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-reasoning-models
sha256: 36aef30f1741650820d7361a97d34e1551e05fcaac8c477899ac3842f73e30c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add a deep reasoning model for complex tasks (preview) - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

[This article is prerelease documentation and is subject to change.]

Your agents can use a deep reasoning model to better understand and complete complex tasks. This capability enhances an agent's decision making and returns more accurate responses.

You can add deep reasoning models to agents with generative orchestration and deep reasoning turned on.

Note

Adding a deep reasoning model in Copilot Studio is currently only supported in the United States and the EU (excluding the United Kingdom). Both regions use the Azure OpenAI o3 model.

Deep reasoning models in Copilot Studio are in preview, and don't make data residency commitments. Your data might be transferred to, and stored and processed in, the United States or any other country in which Microsoft or its subprocessors operate.

For organizations using pay-as-you-go billing: Although deep reasoning is only available in some regions, processing for pay-as-you-go Copilot Credits might occur outside your agent's home region.

Once you turn on deep reasoning for your agent, the agent determines which tasks to apply a deep reasoning to, or you can add the *reason* keyword in the agent's instructions to make the agent apply deep reasoning for specific activity.

Important

This article contains Microsoft Copilot Studio preview documentation and is subject to change.

Preview features aren't meant for production use and might have restricted functionality. These features are available before an official release so that you can get early access and [provide feedback](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553).

If you're building a production-ready agent, see [Copilot Studio overview](fundamentals-what-is-copilot-studio).

## How does deep reasoning work?

Deep reasoning uses an advanced AI model to complete tasks requiring logical reasoning, problem solving, and step-by-step analysis. This model allows your agent to complete complex tasks with greater accuracy, though with slower response times, than default models used by Copilot Studio.

Your agent determines which tasks or steps benefit from applying a deep reasoning model. You can also tell your agents to use deep reasoning to complete tasks by using the keyword *reason* in the agent instructions.

Note

Use of deep reasoning consumes billed Copilot Credits. For information on billed Copilot Credits rates for deep reasoning and other agent activities, see [Billing rates and management](requirements-messages-management).

## Turn on access to deep reasoning models

To use reasoning with an agent, you must [turn on generative orchestration](advanced-generative-actions#turn-on-generative-orchestration-for-an-agent) and access to deep reasoning models for that agent:

1. Open the **Settings** for your agent.
2. Turn on **Deep reasoning (preview).**

## Use a deep reasoning model to complete tasks

Agents with access to deep reasoning models don't use them for all tasks or steps they perform. Instead, agents can use deep reasoning models to complete specific tasks.

Your agent determines which tasks or steps would benefit from a deep reasoning model.

Tip

When an agent uses deep reasoning, text from the model's reasoning process can appear as part of a response to users in published chat. Currently, makers can't suppress this text with a setting.

You can also explicitly instruct the agent to use deep reasoning for specific tasks. Tell the agent to use *reason* in the agent instructions for completing a specific task or step.

For example, these instructions include the keyword *reason* in one of the steps. The agent uses the Azure OpenAI o3 model for that step only:

[![Screenshot of agent details showing the instructions with 'use reason' in one of the steps.](media/authoring-reasoning-models/reasoning-model-instructions-reason.png)](media/authoring-reasoning-models/reasoning-model-instructions-reason.png#lightbox)

1. Parse the request body to identify: Location (e.g., Arizona) and services requested (e.g. cleaning, landscaping, maintenance).
2. Use Get suppliers from ERP flow to retrieve internal supplier data.
3. Search your internal KB for information on suppliers' capacity, location, and performance.
4. Run the Search the web flow and extract Market Share, Revenue, Rank, and other relevant information from all the suppliers.
5. Using the data, use *reason* to provide one top recommendation to the user request along with the relevant context.

Note

An agent can use deep reasoning models for multiple tasks or steps, but each one must contain the keyword *reason.* Because deep reasoning models take longer to respond, using models for multiple steps can substantially slow down your agent's response times.

## Reviewing reasoning model behavior

You can trace when and how your agent uses deep reasoning models in the [Activity](authoring-review-activity) page.

The activity map shows a deep reasoning node where the agent used a deep reasoning model.

To see details, select the reasoning node to expand it. The expanded node explains the reasoning steps and data the model used, and the result the model outputted.

## Related information

- [FAQ for deep reasoning models](faqs-reasoning)
- [Select a primary AI model for your agent](authoring-select-agent-model)
- [Orchestrate agent behavior with generative AI](advanced-generative-actions)
- [Configure high-quality instructions for generative orchestration](guidance/generative-mode-guidance)
- [Preview terms](https://go.microsoft.com/fwlink/?linkid=2105274)
