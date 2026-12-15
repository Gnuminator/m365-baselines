---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-external-response-model
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "N3CcF8JMgm+cCPntXSp3mRW6C2A="
last_modified: Fri, 04 Dec 2026 03:21:29 GMT
learn_updated_at: 2026-11-20T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-external-response-model
sha256: 4bc16ccc5875a546248732bc54ebe0354898bb09c5641829ce63039e816ce4d7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Choose an external model as the primary AI model - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Copilot Studio offers models from multiple providers for your agents. [Read the list of models available in Copilot Studio](authoring-select-agent-model).

- [Anthropic](https://www.anthropic.com/): Anthropic is a Microsoft subprocessor that operates with Microsoft oversight through contractual safeguards and appropriate technical and organizational measures. [Learn more about subprocessors](/en-us/copilot/microsoft-365/connect-to-ai-subprocessor).
- [Mistral](https://mistral.ai/): Mistral models are hosted outside Microsoft and are subject to Mistral terms and data handling. Admins need to review and accept these terms before makers can use the models. [Learn more about using Mistral models](/en-us/copilot/microsoft-365/connect-to-ai-models). These models are available before an official release so that you can get early access and [provide feedback](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553).
- [xAI](https://docs.x.ai/overview): xAI models are hosted outside Microsoft and are subject to xAI terms and data handling. Admins need to review and accept these terms before makers can use the models. [Learn more about using xAI models](/en-us/copilot/microsoft-365/connect-to-ai-models). These models are available before an official release so that you can get early access and [provide feedback](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553).

Important

- External models tagged preview or experimental shouldn't be used for production purposes. You might experience slowdowns or timeouts due to limited capacity and availability, and these models might not be supported in the future. Admins can control access to this feature. Experimental and preview models are subject to [preview terms](https://go.microsoft.com/fwlink/?linkid=2321468). These models are available before an official release so that you can get early access and [provide feedback](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553).
- If you're building a production-ready agent, see [Microsoft Copilot Studio overview](fundamentals-what-is-copilot-studio).
- This article contains Microsoft Copilot Studio external model documentation and is subject to change.

## Select an external model for your agent

1. Go to your agent's **Overview** page.
2. In the **Model** section, select a model under **Anthropic**, **Mistral**, or **xAI**.

You can switch between [different kinds of models](authoring-select-agent-model) at any time.

If external models are visible but you can't select them, that might mean your admin removed access to external models. If an admin removes access to an external model after originally making it available, agents using that model change to another suitable internal model. If a suitable model doesn't exist, the agent errors out and makers must change their models to internal models.

If you can access external models but the model you want to use isn't visible in the model picker, your admin might need to allow external models in the Microsoft 365 admin center.

Note

An external model can also be unavailable based on your network location, independent of your environment's configured region. If a model you previously used becomes unavailable for this reason, select a different available model.

## Admin controls and requirements for external models

Admins control whether makers can add external models to agents. To grant access to external models, admins must complete the following actions:

- [Turn on external models](/en-us/power-platform/admin/allow-llm-generative-responses) in Power Platform admin center for the environment or the environment group.
- Allow access to each external model provider in the Microsoft 365 admin center. Learn more in the Microsoft 365 admin center documentation:

    - [Connect to Anthropic LLM](/en-us/microsoft-365/copilot/connect-to-ai-subprocessor)
    - [Connect to Mistral](/en-us/microsoft-365/copilot/connect-mistral-ai-models)
    - [Connect to xAI](/en-us/microsoft-365/copilot/connect-to-ai-models)

Preview models and external models are two different sets that can overlap but aren't the same, and their settings are separate. For example:

- Admins can block external models but allow preview or experimental models. In this case, makers can't use external models but can use preview, experimental, and generally available internal models.
- Admins can block preview or experimental models but allow external models. In this case, makers can't use any preview or experimental models, but can use any generally available external and internal models.
