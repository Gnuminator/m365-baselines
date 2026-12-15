---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-dspm-intro
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gZawi+FL03UutsBz+AdD/6KUy78="
last_modified: Wed, 09 Dec 2026 02:14:29 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-dspm-intro
sha256: ef38ee55ce95b1a7ca054bba6bd4693cadee5d480e6ed3d3ad7b61c49c044524
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy and use Data Security Posture Management

Microsoft Purview Data Security Posture Management (DSPM) provides a centralized view of your organization's data security posture. DSPM helps you understand your data landscape, identify risks, and take action by providing analytics reports, trends, and actionable recommendations for creating Data Loss Prevention (DLP) and Insider Risk Management policies.

DSPM brings together insights from multiple Microsoft Purview solutions to provide:

- **Trends and analytics reports** to track and understand activities around sensitive data and users
- **Recommendations** that transform raw data discovery into actionable security measures
- **Microsoft Security Copilot-based investigation** for deeper insights through suggested prompts, open prompt investigation, and Promptbooks

In this deployment model, you receive step-by-step guidance to deploy and use DSPM, from establishing foundational elements through taking action on recommendations.

## About this guide

This guide includes the following articles:

- Introduction (this article)
- [Step 1: Establish foundational elements](depmod-dspm-step1)
- [Step 2: Configure access and analytics](depmod-dspm-step2)
- [Step 3: Understand data landscape and risks](depmod-dspm-step3)
- [Step 4: Take action and investigate with Security Copilot](depmod-dspm-step4)

These articles cover:

- Recommended foundational elements to have in place before using DSPM.
- Initial access and configuration for DSPM analytics.
- How to use DSPM reports, trends, and recommendations to understand your data landscape.
- How to create policies and investigate risks using DSPM recommendations and Security Copilot.

## Before you begin

This guide is for administrators with knowledge of Microsoft Purview Data Loss Prevention (DLP), Insider Risk Management, and Information Protection. If you're new to these solutions, refer to these articles to learn more:

- [Learn about data loss prevention](../dlp-learn-about-dlp)
- [Learn about insider risk management](../insider-risk-management)
- [Learn about sensitivity labels](../sensitivity-labels)
- [Learn about Data Security Posture Management](../data-security-posture-management)

## Licensing and subscriptions

See the Microsoft 365 guidance for security & compliance for details on the subscriptions that support the features you're deploying from this guide:

- Microsoft Purview Data Loss Prevention
- Microsoft Purview Insider Risk Management
- Microsoft Purview Information Protection
- Microsoft Security Copilot (optional, for investigation capabilities)

For information on licensing, see [Microsoft 365, Office 365, Enterprise Mobility + Security, and Windows 11 Subscriptions for Enterprises](https://aka.ms/M365EnterprisePlans).

## Deployment overview

The deployment model breaks the approach into four steps:

| Step | Description | Outcome |
| --- | --- | --- |
| [Step 1: Establish foundational elements](depmod-dspm-step1) | Identify sensitive information types (SITs), configure labeling, define Insider Risk Management program, and enable Microsoft Security Copilot. | Full data estate is understood and accessible. |
| [Step 2: Configure access and analytics](depmod-dspm-step2) | Assign roles, enable DLP and Insider Risk Management analytics, and start the initial scan. | DSPM starts pulling insights. |
| [Step 3: Understand data landscape and risks](depmod-dspm-step3) | Review DSPM reports, trends, and recommendations. | Risks are assessed and data security posture is understood. |
| [Step 4: Take action and investigate with Security Copilot](depmod-dspm-step4) | Create policies from recommendations and investigate with Security Copilot. | Actions taken to secure the environment. |

Note

After completing Step 4, plan a monthly iteration cycle to review DSPM recommendations, update policies, and strengthen your overall data security posture.

## Microsoft Purview deployment blueprint

![The image shows the deployment model to deploy and use Microsoft Purview Data Security Posture Management (DSPM) in four steps.](media/dspmdiagram.png)
