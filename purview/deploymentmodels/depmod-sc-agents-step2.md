---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-sc-agents-step2
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Q31jk2Kb7YPJoZYlmi2SHMmNx40="
last_modified: Wed, 09 Dec 2026 06:49:16 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-sc-agents-step2
sha256: 34f75898b48103960d87fec0ef5e5a0e1e26bac5b521b0916ce9b4de4ce024e2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 2: Protect sensitive info in grounding data - Secure and govern Microsoft 365 Copilot agents

This guide is divided into four steps:

- [Introduction](depmod-sc-agents-deployment)
- [Step 1: Discover risks and identify gaps](depmod-sc-agents-step1)
- Step 2: Protect sensitive info in grounding data (this article)
- [Step 3: Protect interactions](depmod-sc-agents-step3)
- [Step 4: Govern interactions](depmod-sc-agents-step4)

![Secure and govern Microsoft 365 Copilot agents deployment blueprint.](media/depmod-sc-agents-deployment/screenshot-2025-08-26-130022.png)

After discovering risks in Step 1, the next step focuses on protecting the grounding data that Microsoft 365 Copilot agents use as knowledge sources. This step includes applying sensitivity labels, managing stale data, and restricting sensitive files from being processed by agents.

## Apply sensitivity labels to SharePoint and Microsoft Dataverse

Apply [sensitivity labels](../sensitivity-labels) to content in SharePoint and Microsoft Dataverse to classify and protect grounding data. Sensitivity labels travel with the content and Microsoft 365 Copilot agents respect them, ensuring that agents don't surface sensitive information to unauthorized users.

When a user interacts with a Copilot agent, the conversation displays the most restrictive sensitivity label from the references used to formulate a response. Responses include only content from references where the user has appropriate permissions.

To learn more about deploying sensitivity labels, see:

- [Create and configure sensitivity labels](../create-sensitivity-labels)
- [Enable sensitivity labels for SharePoint and OneDrive](../sensitivity-labels-sharepoint-onedrive-files)
- [Secure by default with Microsoft Purview](depmod-secure-by-default-intro) deployment model

## Reduce stale data to improve agent response accuracy with Microsoft Purview Data Lifecycle Management

Use Microsoft Purview [Data Lifecycle Management](../data-lifecycle-management) to reduce stale data and improve agent response accuracy. [Retention policies](../create-retention-policies) help ensure that outdated or irrelevant content is removed from SharePoint and OneDrive, reducing the likelihood of agents surfacing inaccurate or outdated information in responses.

1. Create a retention policy targeting SharePoint sites and OneDrive accounts that serve as agent knowledge sources.
2. Set retention and deletion periods based on your organization's data freshness requirements.

## Restrict sensitive files from Microsoft 365 Copilot processing with Microsoft Purview DLP

Use Microsoft Purview Data Loss Prevention (DLP) for Microsoft 365 Copilot to restrict sensitive files from being processed by Copilot agents. For detailed steps on creating DLP policies, see [Create and deploy DLP policies](../dlp-create-deploy-policy). To learn about DLP for Copilot, see [Learn about DLP for Microsoft 365 Copilot](../dlp-microsoft365-copilot-location-learn-about).

1. Create a custom DLP policy with **Microsoft 365 Copilot** as the location.
2. Set conditions to detect content labeled with specific sensitivity labels (for example, Highly Confidential).
3. Set the action to restrict Copilot from processing the file.
4. Run in simulation mode first to understand the impact on agent responses.

Tip

Review the DLP activity explorer to identify which files are restricted before enforcing the policy.

## Implement Data policies for Microsoft Dataverse

Implement Data policies for Microsoft Dataverse to restrict sensitive data from being used as a knowledge source for agents. Data policies provide controls over which Dataverse content agents can access and include in their responses.

To learn more, see [Learn about DLP for Microsoft 365 Copilot](../dlp-microsoft365-copilot-location-learn-about).

## Implement oversharing DLP policy for SharePoint and OneDrive

Implement an oversharing DLP policy for SharePoint and OneDrive to detect "anyone" sharing links for labeled and unlabeled data. This policy helps ensure that broadly shared content isn't inadvertently surfaced through agent responses to users who shouldn't have access.

For more information, see [Data Loss Prevention policy reference](../dlp-policy-reference).

## Summary

At the end of this step, your organization has:

- Sensitivity labels applied to grounding data in SharePoint and Microsoft Dataverse.
- Retention policies reducing stale data to improve agent response accuracy.
- DLP policies restricting highly sensitive files from Microsoft 365 Copilot processing.
- Data policies for Microsoft Dataverse controlling agent access to sensitive data.
- Oversharing DLP policies detecting broadly shared content in SharePoint and OneDrive.
