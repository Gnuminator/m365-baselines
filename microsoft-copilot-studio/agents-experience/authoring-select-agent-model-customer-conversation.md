---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-select-agent-model-customer-conversation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "b3BWvq+b7FM3Pq9zrA/kXlPisCk="
last_modified: Fri, 04 Dec 2026 03:14:35 GMT
learn_updated_at: 2026-11-17T15:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-select-agent-model-customer-conversation
sha256: 7902529f9b67345fc2423a55ebb540493268c6a35e9272a8f5c31a26a166eb28
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Select a model for an agent (Customer Conversation) - Microsoft Copilot Studio

The model your agent uses affects its reasoning capabilities, response quality, and performance. You can select and change your agent's model from the **Build** tab.

The models available to you depend on the geography of your environment and on whether your administrator has the [**Move data across regions**](/en-us/power-platform/admin/geographical-availability-copilot?tabs=new#copilots-and-generative-ai-features-that-depend-on-data-movement-across-regions) setting turned on.

Note

After you first publish an agent, you must republish it for changes to the **Move data across regions** setting to take effect.

## Change your agent's model mode

1. Open your agent in Copilot Studio, and select the **Build** tab.
2. In the primary agent, select the model mode you want. This mode applies to your primary agent and all sub-agents.

### Available modes

The following modes are available:

| Mode | Recommended for |
| --- | --- |
| Auto — optimized for cost | Chat and text-first scenarios |
| Auto — optimized for latency | Voice and real-time scenarios |

Note

This model selection applies only to your primary agent (and all sub-agents). A [connected agent](add-agent-connected-customer-conversation) hosted in Microsoft Foundry uses a model selected separately, in Microsoft Foundry, which also affects how long the connected agent takes to respond.

## Available models

The following models are generally available (GA):

- gpt-5.6-sol quick response
- gpt-realtime-2.1
- gpt-5-chat

## Geographic availability of models

Model availability varies by geography. In the following table, **GA (cross-geo)** indicates that the model uses cross-geography processing. **N/A** indicates that the model isn't available in that geography.

| Model | Asia | Australia | Canada | Europe (except UK) | Switzerland | United Arab Emirates | United Kingdom | United States |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gpt-5.6-sol quick response | GA | GA (cross-geo) | GA (cross-geo) | GA | GA (cross-geo) | GA (cross-geo) | GA (cross-geo) | GA |
| gpt-realtime-2.1 | GA (cross-geo) | GA | GA (cross-geo) | GA | GA (cross-geo) | GA (cross-geo) | GA (cross-geo) | GA |
| gpt-5-chat | N/A | GA | N/A | N/A | N/A | N/A | N/A | N/A |

Cross-geo calls for Switzerland and the United Kingdom remain within the EU data boundary.

## Admin controls for AI model selection

Administrators can allow or block makers from adding preview and experimental AI models to agents by using the following settings:

- Administrators can choose to allow or block preview and experimental models in an environment. To use these models, the [**Preview and experimental AI models**](/en-us/power-platform/admin/settings-features?tabs=new#preview-and-experimental-ai-models-formerly-ai-builder) setting must be turned on for your environment.
- Data processed within a preview or experimental model might be processed and stored outside of your organization's geographical boundaries. To make experimental models available, your environment must have the [**Move data across regions**](/en-us/power-platform/admin/geographical-availability-copilot?tabs=new#copilots-and-generative-ai-features-that-depend-on-data-movement-across-regions) setting turned on. The tenant administrator manages this environment-level setting in the Power Platform admin center.

## Limitations of experimental and preview models

You can explore and test experimental and preview models, but don't use them for production:

- They might show variability in performance, response quality, latency, or message consumption, and might time out or be unavailable.
- If you publish an agent with an experimental or preview model, and users use the agent, that use is billed at the established rates.

Feel free to experiment with these models. However, be cautious about deploying them in production environments.

Experimental and preview models are subject to [preview terms](https://www.microsoft.com/business-applications/legal/supp-powerplatform-preview/). Microsoft makes these models available before an official release so that you can get early access and provide feedback. If you're building a production-ready agent, see [Copilot Studio overview](../fundamentals-what-is-copilot-studio).

## Related information

- [Configure agent details and instructions (Customer Conversation)](authoring-instructions-customer-conversation)
- [About agents powered by the Customer Conversation harness](overview-customer-conversation)
