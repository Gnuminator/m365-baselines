---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-select-agent-model
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "beMwEZY0SS3HMj6pT3KTgKjjPA8="
last_modified: Fri, 04 Dec 2026 03:49:56 GMT
learn_updated_at: 2026-11-19T01:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-select-agent-model
sha256: 3e1f7abd4667b9ff120e5de84fa9e80e1217ccdf457e611143d16f4766b72408
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Select a model for an agent (Microsoft Copilot) - Microsoft Copilot Studio

The model your agent uses affects its reasoning capabilities, response quality, and performance. You can select and change your agent's model from the **Build** tab in the components panel.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](billing-credit-overview).

## About model selection

The new agent experience supports multiple AI models with different capabilities and performance characteristics. The model you choose affects:

- **Reasoning depth**: More capable models can handle complex, multi-step reasoning tasks.
- **Response quality**: Different models produce varying levels of nuance and accuracy.
- **Speed**: Some models respond faster but may be less capable for complex tasks.

## Available models

For full model availability, see [available models](authoring-agent-model-availability).

### Limitations of experimental and preview models

You can explore and test experimental and preview models, but don't use them for production:

- They might show variability in performance, response quality, latency, or message consumption, and might time out or be unavailable.
- If you publish an agent with an experimental or preview model, and users use the agent, that use is billed at the [established rates](../faq-billing-licensing).

Experimental and preview models are subject to [preview terms](https://go.microsoft.com/fwlink/?linkid=2321468). Microsoft makes these models available before an official release so that you can get early access and [provide feedback](https://powerusers.microsoft.com/t5/Forums/ct-p/pva_forums). If you're building a production-ready agent, see [Copilot Studio overview](../fundamentals-what-is-copilot-studio).

## Change your agent's model

1. Open your agent in Copilot Studio.
2. Select the **Build** tab.
3. In the components panel, select the **Model** list.
4. Select the model you want.
5. Select **Save** to apply the change.

## Admin controls for AI model selection

Administrators can allow or block makers from adding preview and experimental AI models to agents by using the following settings:

- Administrators can choose to allow or block preview and experimental models in an environment. To use these models, the [Preview and experimental AI models](/en-us/power-platform/admin/settings-features?tabs=new#preview-and-experimental-ai-models-formerly-ai-builder) setting must be turned on for your environment.
- Data processed within a preview or experimental model might be processed and stored outside of your organization's geographical boundaries. To make experimental models available, your environment must have the [Move data across regions](/en-us/power-platform/admin/geographical-availability-copilot?tabs=new#copilots-and-generative-ai-features-that-depend-on-data-movement-across-regions) setting turned on. The tenant administrator manages this environment-level setting in the Power Platform admin center.

### Admin controls and requirements for external models

Admins control whether makers can add external models to agents. To grant access to external models, admins must complete the following actions:

- [Turn on external models](/en-us/power-platform/admin/allow-llm-generative-responses) in Power Platform admin center for the environment or the environment group.
- Allow access to each external model provider in the Microsoft 365 admin center. Learn more in the Microsoft 365 admin center documentation:

    - [Connect to Anthropic LLM](/en-us/microsoft-365/copilot/connect-to-ai-subprocessor)
    - [Connect to Mistral](/en-us/microsoft-365/copilot/connect-mistral-ai-models)
    - [Connect to xAI](/en-us/microsoft-365/copilot/connect-to-ai-models)

Preview models and external models are two different sets that can overlap but aren't the same, and their settings are separate. For example:

- Admins can block external models but allow preview or experimental models. In this case, makers can't use external models but can use preview, experimental, and generally available internal models.
- Admins can block preview or experimental models but allow external models. In this case, makers can't use any preview or experimental models, but can use any generally available external and internal models.

## Related information

- [Model availability in Copilot Studio](authoring-agent-model-availability)
- [Build an agent](build-new-agent)
- [Configure agent details and instructions](authoring-instructions)
- [Agents overview](overview)
- [Share your agent with others](authoring-share-agent)
- [Select a model for an agent (Customer Conversation)](authoring-select-agent-model-customer-conversation)
