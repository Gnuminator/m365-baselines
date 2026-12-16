---
source: https://learn.microsoft.com/copilot/manage/wordexcelppt-agents
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7ECXMH6vmd6/ttwNcRadnR9TYVw="
last_modified: Wed, 09 Dec 2026 06:25:38 GMT
learn_updated_at: 2026-12-09T06:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/wordexcelppt-agents
sha256: 450c4ced7d8a23e8cadba4c7e1d471b1209fe45f1960a6faa42bfda7752b4b29
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create files with Word, Excel, and PowerPoint Agents in Microsoft Copilot

Word, Excel, and PowerPoint Agents are premium capabilities available only to users with a paid Microsoft 365 Copilot license. These agents use advanced AI models to create Word, Excel, and PowerPoint files within Microsoft Copilot.

## Admin enablement and controls

These agents exclusively use Anthropic's AI models. This AI model must be enabled. These requirements are mandatory for [Word, Excel, and PowerPoint Agents](wordexcelppt-agents) to function.

Administrators can disable access to reasoning models at any time. If your organization decides to stop using Anthropic models, you can block the provider in the admin center. This prevents users from accessing or using the agents, including users with a paid Microsoft 365 Copilot license.

[Word, Excel, and PowerPoint Agents](https://support.microsoft.com/topic/76691f5e-bb19-4029-a34d-33a00e0a0c4f) in the Microsoft Copilot app are installed by Microsoft. For users with a paid Microsoft 365 Copilot license, the agents appear in the **Tools** menu and under **All Agents** in the left navigation pane when Anthropic models are enabled for the tenant. Admins can manage these agents similarly to other agents that were installed by [Microsoft](copilot-agent-install).

If administrators disable Anthropic models, [Word, Excel, and PowerPoint Agents](https://support.microsoft.com/topic/76691f5e-bb19-4029-a34d-33a00e0a0c4f) are unavailable, including for users with a paid Microsoft 365 Copilot license. The Office Agent might still appear in the agent store, but users can't access or use it. Visibility in the agent store doesn't indicate that Anthropic models are enabled for the tenant.

### Connect to AI models in the Microsoft 365 admin center

For steps on how to connect to Anthropic's AI models, see [Anthropic as a subprocessor for Microsoft Online Services](../implement/connect-to-ai-subprocessor).

### Disable connection to AI models

For steps on how to disable the connection to Anthropic's AI models, see [Disable the use of Claude models](../implement/connect-to-ai-subprocessor#disable-the-use-of-claude-models).

## Data Privacy and Security

Anthropic operates as a Microsoft subprocessor for these Microsoft Copilot capabilities under Microsoft's direction and contractual safeguards. This includes coverage under the [Microsoft Product Terms](https://www.microsoft.com/licensing/terms) and [Microsoft Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA). For more information, see [Claude models from Anthropic in Microsoft Online Services](../implement/connect-to-ai-subprocessor).

## Enterprise Data

As part of the premium, licensed Microsoft 365 Copilot experience, Word, Excel, and PowerPoint Agents can access organizational data. The agents use Work IQ to retrieve information from files, emails, meetings, and sites that the licensed user has permission to access, similar to other Microsoft 365 Copilot experiences.

Microsoft ensures secure handling of data, when integrating with AI models. Microsoft performs all searches, and only relevant context is shared with the reasoning model. So the data provided is limited to what you are authorized to view, with sensitivity labels and compliance policies fully respected.

Generated content is stored securely in OneDrive. All documents created by these agents are saved within your organization's tenant, maintaining governance and compliance standards.

## Limitations and support

Access to Word, Excel, and PowerPoint Agents requires a paid Microsoft 365 Copilot license. The agents aren't available to Copilot Chat users who don't have a Microsoft 365 Copilot license. Licensed users can use the agents in all officially supported Microsoft Copilot languages. For the complete list of supported languages, see [Supported languages for Microsoft Copilot](https://support.microsoft.com/office/supported-languages-for-microsoft-365-copilot-94518d61-644b-4118-9492-617eea4801d8).

Feedback mechanisms exist for reporting inaccuracies or inappropriate content; support articles provide further guidance.
