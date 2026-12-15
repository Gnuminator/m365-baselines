---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-sc-agents-step3
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8TNLeEm7dAKFq2y1P4PE9VAHpXc="
last_modified: Wed, 09 Dec 2026 06:49:16 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-sc-agents-step3
sha256: 9c4c176b10e1ac9bc9f26d33dd82fdeb8c422fcbee78d7360f2e5c990ddbe763
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 3: Protect interactions - Secure and govern Microsoft 365 Copilot agents

This guide is divided into four steps:

- [Introduction](depmod-sc-agents-deployment)
- [Step 1: Discover risks and identify gaps](depmod-sc-agents-step1)
- [Step 2: Protect sensitive info in grounding data](depmod-sc-agents-step2)
- Step 3: Protect interactions (this article)
- [Step 4: Govern interactions](depmod-sc-agents-step4)

![Secure and govern Microsoft 365 Copilot agents deployment blueprint.](media/depmod-sc-agents-deployment/screenshot-2025-08-26-130022.png)

After protecting grounding data in Step 2, focus on protecting the interactions themselves. Microsoft Purview provides capabilities to enforce sensitivity label inheritance in agent conversations, restrict processing of sensitive files referenced in interactions, and detect risky AI interactions.

## Use automatic sensitivity label inheritance from SharePoint and Microsoft Dataverse

Microsoft 365 Copilot conversations automatically display and respect [sensitivity labels](../ai-m365-copilot#sensitivity-labels-and-ai-interactions) applied to data in SharePoint and Microsoft Dataverse. When a user interacts with a Copilot agent, the conversation inherits the most restrictive sensitivity label from the referenced content.

Verify that automatic label inheritance is working correctly:

1. Verify that [sensitivity labels are applied](../create-sensitivity-labels) to content in SharePoint sites and Microsoft Dataverse that serve as agent knowledge sources.
2. Open a Microsoft 365 Copilot conversation that references labeled content.
3. Confirm that the conversation displays the [most restrictive sensitivity label](../ai-m365-copilot#sensitivity-labels-and-ai-interactions) from the referenced sources.

This automatic label inheritance ensures that:

- A sensitivity label is displayed for the entire conversation.
- Users are aware of the sensitivity level of the information they're working with.
- Protection policies associated with the label are enforced on the conversation.

## Restrict Microsoft 365 Copilot from processing sensitive files referenced in interactions

Use Microsoft Purview Data Loss Prevention (DLP) for Microsoft 365 Copilot to restrict Copilot from processing sensitive files referenced in interactions. This restriction ensures that sensitive prompts aren't used for web queries and that highly sensitive content isn't included in agent responses, even when a user has access to the file.

Important

DLP for Microsoft 365 Copilot provides a critical layer of protection by ensuring that even if sensitive files are accessible, the system doesn't process them or include them in agent responses when they match your DLP policy conditions.

For more information, see [Learn about DLP for Microsoft 365 Copilot](../dlp-microsoft365-copilot-location-learn-about).

## Detect risky AI interactions with Microsoft Purview Insider Risk Management

Use Microsoft Purview [Insider Risk Management's](../insider-risk-management) Risky AI usage [policy template](../insider-risk-management-policy-templates) to detect risky AI interactions across your organization. This policy identifies users who engage in potentially suspicious interactions with AI agents, such as attempts to access sensitive content or exfiltrate data through prompts.

1. [Create an Insider Risk Management policy](../insider-risk-management-configure) using the **Risky AI usage** template.
2. Configure the policy scope, triggers, and thresholds based on your organization's risk tolerance.
3. Turn on the policy.

## Summary

At the end of this step, your organization has:

- Automatic sensitivity label inheritance in Microsoft 365 Copilot conversations.
- DLP policies restricting Copilot from processing sensitive files referenced in interactions.
- Insider Risk Management policies detecting risky AI interactions.
