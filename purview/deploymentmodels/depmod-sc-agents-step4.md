---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-sc-agents-step4
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QREYk65rgYAwc6ZVl2ybnTZ4sHU="
last_modified: Wed, 09 Dec 2026 06:49:16 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-sc-agents-step4
sha256: 9a59fa2dccaced5799fda270dbf3e8556b06190432a22b7d2ae1e86c8d5f4d4d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 4: Govern interactions - Secure and govern Microsoft 365 Copilot agents

This guide is divided into four steps:

- [Introduction](depmod-sc-agents-deployment)
- [Step 1: Discover risks and identify gaps](depmod-sc-agents-step1)
- [Step 2: Protect sensitive info in grounding data](depmod-sc-agents-step2)
- [Step 3: Protect interactions](depmod-sc-agents-step3)
- Step 4: Govern interactions (this article)

![Secure and govern Microsoft 365 Copilot agents deployment blueprint.](media/depmod-sc-agents-deployment/screenshot-2025-08-26-130022.png)

The final step focuses on governing interactions with Microsoft 365 Copilot agents. After you put discovery, protection, and interaction-level controls in place, your organization needs to retain, investigate, and govern agent interaction data to ensure ongoing compliance and respond to incidents.

## Retain and delete interactions with Microsoft Purview Data Lifecycle Management

Use Microsoft Purview [Data Lifecycle Management](../data-lifecycle-management) retention policies to retain interactions for future investigations and delete interactions based on retention requirements. [Create retention policies](../create-retention-policies) to ensure agent interaction data is preserved when needed and removed when no longer required.

1. Create a retention policy that includes Microsoft 365 Copilot interaction locations.
2. Set retention and deletion periods based on your organization's compliance requirements.

## Detect inappropriate behaviors with Microsoft Purview Communication Compliance

Use Microsoft Purview [Communication Compliance](../communication-compliance-copilot) policies with built-in classifiers to detect inappropriate behaviors in agent interactions, including jailbreak attempts, harassment, inappropriate images, and other policy-violating content.

## Investigate legal and internal cases with Microsoft Purview eDiscovery

Use Microsoft Purview [eDiscovery](../edisc-search-copilot-data) to preserve, collect, analyze, review, and export agent interactions for legal and internal investigations.

## Investigate interactions and grounding data with Microsoft Purview Data Security Investigations

Use Microsoft Purview [Data Security Investigations](../data-security-investigations) to investigate interactions and grounding data by leveraging the power of AI. DSI provides advanced investigation capabilities that help you understand the full context of security incidents involving agent interactions.

To learn more, see [Learn about data security investigations](../data-security-investigations).

## Identify and address gaps in meeting AI regulations with Microsoft Purview Compliance Manager

Use Microsoft Purview Compliance Manager to identify and address gaps in meeting AI regulations on an ongoing basis. As regulatory requirements evolve, Compliance Manager helps ensure your organization stays current with AI governance obligations.

To learn more, see [Microsoft Purview Compliance Manager](../compliance-manager).

## Summary

At the end of this step, your organization has:

- Retention policies governing the lifecycle of Microsoft 365 Copilot agent interaction data.
- Communication Compliance policies detecting inappropriate behaviors in agent interactions.
- eDiscovery capabilities to investigate agent interactions when needed.
- Data Security Investigations providing AI-powered investigation of interactions and grounding data.
- Ongoing compliance monitoring through Compliance Manager for AI regulations.
