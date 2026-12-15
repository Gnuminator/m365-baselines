---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-sc-agents-deployment
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ugip7MJlSWrXu2Va11KNVRUBkcI="
last_modified: Wed, 09 Dec 2026 06:49:16 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-sc-agents-deployment
sha256: d74a78a01a007f9cbbf27d1baf002810257e5a812bba1abe8803a0d98bb99924
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Secure and govern Microsoft 365 Copilot agents

[Agents in Microsoft 365](https://adoption.microsoft.com/ai-agents/agents-in-microsoft-365/) bring specialized skills and knowledge into Microsoft 365 Copilot. These agents are embedded directly in Microsoft 365 Copilot Chat and the Microsoft 365 apps you use every day. These out-of-the-box agents take on unique roles to work alongside you and your team. This collaboration makes your work easier, keeps teams aligned, and helps accelerate decision-making to unlock faster business value.

Agents in Microsoft 365 Copilot leverage information in SharePoint and Microsoft Dataverse, which raises concerns for organizations about oversharing, data loss, and insider risks. If grounding data and agent interactions aren't secured, it could lead to:

- Access to information beyond what the user needs for their role
- Unauthorized disclosure of confidential information
- Out-of-date or irrelevant responses

By addressing these risks, organizations can ensure that agents are secured end to end.

In this deployment model, you find a recommended approach to secure agents in Microsoft 365 by using Microsoft Purview, from grounding data to interactions.

## About this guide

This guide includes the following articles:

- Introduction (this article)
- [Step 1: Discover risks and identify gaps](depmod-sc-agents-step1)
- [Step 2: Protect sensitive info in grounding data](depmod-sc-agents-step2)
- [Step 3: Protect interactions](depmod-sc-agents-step3)
- [Step 4: Govern interactions](depmod-sc-agents-step4)

These articles cover:

- A problem summary of why you need to secure agents in Microsoft 365.
- A recommended, staged approach to secure agents in Microsoft 365.
- Detailed guidance for using Microsoft Purview features to secure agents in Microsoft 365, from grounding data to interactions.

## Before you begin

This guide is for administrators with knowledge of Microsoft Purview Information Protection, Data Loss Prevention (DLP), Insider Risk Management, Data Lifecycle Management, and Compliance Manager. If you're new to these solutions, refer to these articles to learn more:

- [Learn about sensitivity labels](../sensitivity-labels)
- [Learn about data loss prevention](../dlp-learn-about-dlp)
- [Learn about insider risk management](../insider-risk-management)
- [Learn about data lifecycle management](../data-lifecycle-management)
- [Microsoft Purview Compliance Manager](../compliance-manager)
- [Data security and compliance protections for generative AI apps](../ai-microsoft-purview)

## Licensing and subscriptions

See the Microsoft 365 guidance for security and compliance for details on the subscriptions that support the features you're deploying from this guide:

- Microsoft Purview Information Protection
- Microsoft Purview Data Loss Prevention
- Microsoft Purview Insider Risk Management
- Microsoft Purview Data Lifecycle Management
- Microsoft Purview Communication Compliance
- Microsoft Purview eDiscovery
- Microsoft Purview Compliance Manager

For information on licensing, see [Microsoft 365, Office 365, Enterprise Mobility + Security, and Windows 11 Subscriptions for Enterprises](https://aka.ms/M365EnterprisePlans).

## Deployment overview

The deployment model breaks the approach into four steps:

| Step | Description | Outcome |
| --- | --- | --- |
| [Step 1: Discover risks and identify gaps](depmod-sc-agents-step1) | Turn on auditing, discover oversharing risks, and identify gaps in AI regulations. | Potential gaps in data security are discovered. |
| [Step 2: Protect sensitive info in grounding data](depmod-sc-agents-step2) | Apply sensitivity labels, reduce stale data, and restrict sensitive files from Copilot processing. | Sensitive info in grounding data isn't used as a knowledge source. |
| [Step 3: Protect interactions](depmod-sc-agents-step3) | Enforce label inheritance in conversations and detect risky AI interactions. | Interactions are protected from data loss and insider risk. |
| [Step 4: Govern interactions](depmod-sc-agents-step4) | Retain, investigate, and govern AI interaction data. | Interactions with agents are retained for future investigations. |

## Microsoft Purview deployment blueprint

![The image shows the deployment model to secure and govern Microsoft 365 Copilot agents with Microsoft Purview in four steps.](media/depmod-sc-agents-deployment/screenshot-2025-08-26-130022.png)
