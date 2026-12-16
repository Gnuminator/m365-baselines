---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "g7khDipY7/Dt3yo6W1+JTBq7aVw="
last_modified: Fri, 04 Dec 2026 04:21:24 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-overview
sha256: 871a071e48ede96c696bd462f694a5a646f1aefa5afaa42cb63dab8cfb88c8c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Frontier Tuning overview (Frontier)

Frontier Tuning turns your business expertise into learning environments where AI can train, be evaluated, and get better over time.

Frontier Tuning has three parts:

- **A continuously evolving environment.** Tuning runs in a managed Reinforcement Learning Environment (RLE) for post-training and inference. During training, the system learns from real workflows, tool usage, and eval signals. At inference, it explores multiple frontier and fine-tuned models from Microsoft AI and OpenAI across turns to find stronger candidate paths. It then returns an answer. The system improves continuously as it learns from each interaction.
- **Your company's data, domain knowledge, and workflows, in one platform.** You bring business data and know-how into the RLE, including content, processes, conventions, terminology, and workflows. A guided experience helps teams bring in data and start tuning without a data science degree.
- **Tuned models, skills, and harness that stay within your compliance boundary.** The system produces tuned models, embeddings, skills, orchestration logic, and a runtime harness. These outputs run on your data, with your controls, without leaving your compliance boundary. The models inherit your access controls, so only people who could see the underlying data can access models built from it. Virtualized tools intercept supported writes, but tool calls can still have side effects.

As knowledge in your environment grows, the models and harness evolve to improve agents for your organization's work.

Preview features are subject to the [Microsoft 365 supplementary terms](/en-us/legal/microsoft-365/supplemental-terms) and might not reach general availability.

## Why Frontier Tuning

A general-purpose model's performance can vary on organization-specific work. A workflow might handle one task well but miss a policy, process step, formatting convention, or judgment call on another. It doesn't automatically learn from those mistakes.

Frontier Tuning creates a repeatable learning loop around representative work. Explicit standards and evaluation evidence help your organization identify gaps and assess whether a change improves the result.

## How Frontier Tuning works

A tuning environment brings together skills, evaluation criteria, samples, knowledge sources, tools, and model settings for a task.

For the steps to capture expertise, evaluate responses, and make improvements, see [Frontier Tuning process](copilot-tuning-process).

## Key capabilities

Frontier Tuning brings together seven capabilities:

- **Make standards explicit and measurable.** Subject-matter experts define skills, evaluation criteria, and sample prompts that describe success.
- **Capture expertise in familiar ways.** Experts contribute through questions in chat, narrated recordings, or suggestions based on their Microsoft 365 work, and review drafts before saving or sharing them.
- **Ground agents in content and systems.** Knowledge sources include SharePoint, OneDrive, Teams, and meeting content. Connectors provide access to enterprise systems. Real, virtualized, and mock tools serve different evaluation needs.
- **Measure before changing behavior.** Held-out samples, controlled model and inference-strategy comparisons, and grader reasoning help your team assess results.
- **Choose improvements using evidence and cost.** Your team can change inference strategies, refine skills and evaluation criteria, or fine-tune a model when the expected gain justifies it. No fixed escalation order or lowest-cost outcome is implied.
- **Use results where work happens.** Publication can target a Microsoft 365 agent or a single Microsoft 365 skill. Coding agents and Model Context Protocol (MCP) clients can call a tuning environment through supported routes.
- **Govern data, published assets, and spending.** SharePoint Embedded containers, SharePoint and Microsoft Purview controls, Microsoft Agent 365, and Copilot Credits provide distinct governance and cost contexts.

Virtualized tools can use real reads while intercepting supported writes. A nominal read can still have side effects, and mock results don't establish performance on business data. Don't treat either mode as a universal guarantee against production changes. See [Tools and connectors in Frontier Tuning](copilot-tuning-tools) and [Frontier Tuning flow choices](copilot-tuning-flows).

## Who uses Frontier Tuning

| Participant | Responsibility |
| --- | --- |
| **Makers and developers** | Create tuning environments, add skills, criteria, knowledge, tools, and samples, run evaluations and tuning, and prepare results for publication. |
| **Subject-matter experts** | Define quality standards, contribute instructions, recordings, criteria, and samples, and review results without needing to write code. |
| **Contributors** | Help makers edit skills, criteria, and samples and run evaluations in an environment shared with them. |
| **Knowledge workers and developers** | Use published agents or skills in Microsoft 365 Copilot, or call a tuning environment from a coding agent or MCP client through a supported route. |
| **Admins** | Govern eligibility, access, data, cost, and lifecycle through Microsoft 365, AI, security, compliance, and billing administration tools. |

Subject-matter experts can capture expertise or provide feedback through Share Your Expertise in Microsoft 365 Copilot Cowork. They review their contributions before saving or sharing them. See [Share expertise for Frontier Tuning](copilot-tuning-share-expertise) for capture choices, review, and contribution boundaries.

Makers can use GitHub Copilot plugins. See [Build and evaluate agents and skills with the Frontier Tuning plugin for GitHub Copilot](copilot-tuning-github-copilot-plugin), or use the CLI directly: [Install and set up the Frontier Tuning CLI](copilot-tuning-set-up-cli?tabs=windows).

## Frontier Tuning lifecycle

The lifecycle distinguishes environment development, publication, consumption, and ongoing governance. Publication and model fine-tuning are optional; editing or evaluating an environment doesn't automatically publish it.

[!\[Diagram of Frontier Tuning creation tools, training environment, inference harness, and model tuning within a Microsoft 365 compliance boundary.\](media/copilot-tuning-overview/frontier-tuning-platform.png)
 The substrate tools and data layer is labeled Outlook, Teams, OneDrive, SharePoint, and M365. External tool sources connect to tool provisioning. User icons connect to the creation tools and the agent.](media/copilot-tuning-overview/frontier-tuning-platform.png#lightbox)

*Overview of Frontier Tuning Platform*

| Stage | What happens | Participants |
| --- | --- | --- |
| **Create** | A maker provisions a tuning environment, optionally from an available prebuilt template, and defines its business purpose. | Makers |
| **Configure and improve** | The team adds skills, criteria, knowledge, tools, and samples, evaluates results, refines the environment, and optionally fine-tunes a model. | Makers, contributors, and subject-matter experts |
| **Publish** | A maker publishes an environment as a Microsoft 365 agent or an individual skill as a Microsoft 365 skill, or cowork plugin, where supported and enabled. | Makers |
| **Consume** | Users work with a published agent or skill in Microsoft 365 Copilot, or developers call the environment through a supported coding-agent or MCP route. | Knowledge workers and developers |
| **Govern** | Administrators control eligibility, access, data, cost, and lifecycle. | Microsoft 365, AI, security, compliance, and billing admins |

A published agent, a published skill, and direct access to an environment are different consumption paths. Their audiences, permissions, and hosts need separate assessment. See the [Frontier Tuning admin guide](copilot-tuning-admin-guide) for administrative context, not publication instructions.

## Ways to work with Frontier Tuning

Choose an experience based on the participant and task. A maker's authoring tool, an expert's contribution experience, and a consumer's host aren't interchangeable.

| Experience | Intended use |
| --- | --- |
| [Tuning CLI documentation](https://ft-cli-docs.bluebeach-20303fe3.eastus2.azurecontainerapps.io/) | Makers and developers create and operate environments from a terminal or scripts. |
| [Frontier Tuning plugin for GitHub Copilot](copilot-tuning-github-copilot-plugin) | Makers use a conversational tuning partner to build, evaluate, and improve an agent. |
| [Share Your Expertise in Microsoft 365 Copilot Cowork](copilot-tuning-share-expertise) | Experts capture and review expertise or feedback in plain language, including proactive contribution and personal capture. |
| Microsoft 365 Copilot | Knowledge workers use published agents and skills where the output type and host are supported. |

## Data and governance boundaries

For access requirements, data protection, and administrative controls, see the [Frontier Tuning admin guide](copilot-tuning-admin-guide).

## Availability and requirements

For eligibility and setup requirements, see the [Frontier Tuning admin guide](copilot-tuning-admin-guide).

For connector-based tools in tuning environments, see [Tools and connectors in Frontier Tuning](copilot-tuning-tools).

## Responsible use and legal obligations

The AI administrator is responsible for ensuring that your use of this product complies with all applicable data protection, privacy, and intellectual property laws. This includes meeting your obligations as a Data Controller under regulations such as the GDPR or CCPA.

### Data controller obligations

- You're responsible for how data is collected, stored, and used within your tenant environment.
- You must ensure that your data practices meet legal requirements for transparency, consent, access, and deletion.
- You're responsible for verifying the accuracy, appropriateness, and compliance of any outputs generated from this system before using them. This review might require input from subject-matter experts.

### Copyright and model training

- If you choose to train a custom model using your own data, you must ensure that you have the appropriate rights or licenses for any copyrighted materials included in the training set.
- Copyright protection won't apply to models trained using unauthorized copyrighted content. You assume full responsibility for any such use.

### Data deletion

- If a user whose data is used in training a model submits a valid deletion request under GDPR (or similar regulations), you're required to retrain the model.
- When you fine-tune a model, the model weights are adjusted based on the training data. You can delete the fine-tuned model at any time.

We're opening the private preview to more customers in the Frontier program. If you have specialized work, experts who know what good looks like, and a standard AI needs to meet before you'll rely on it, we'd like to hear from you. There's no charge for Frontier Tuning during the private preview. Pricing details will be shared before it becomes more broadly available.
