---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-lightweight-dlp-intro
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XuVhGakITzKq9tVALoUrWOGozL4="
last_modified: Wed, 09 Dec 2026 00:22:38 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-lightweight-dlp-intro
sha256: 71240bea0254b7f04146565d7a144f3619ca2ecd89f1c7aad91616c312fea2d1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Lightweight guide to mitigate data leakage

This deployment model enables core data security capabilities with minimal configuration, focusing on essential steps to get started quickly. It's designed for organizations that want to protect confidential data across their Microsoft 365 estate using a progressive Good/Better/Best approach.

The model uses Microsoft Purview Information Protection and Data Loss Prevention (DLP) to establish foundational data security, then progressively expands protection to endpoints, automates classification, and enables continuous improvement through Microsoft Purview Insider Risk Management and Adaptive Protection.

## About this guide

This guide includes the following articles:

- Introduction (this article)
- [Step 1: Establish foundational data security](depmod-lightweight-dlp-step1)
- [Step 2: Expand protection to endpoints](depmod-lightweight-dlp-step2)
- [Step 3: Continuous improvement](depmod-lightweight-dlp-step3)

These articles cover:

- How to create and deploy sensitivity labels and DLP policies with minimal configuration.
- How to expand protection to endpoints, Microsoft Teams, and email with custom sensitive information types (SITs) and auto-labeling.
- How to encrypt files, extend service-side auto-labeling, and enable Adaptive Protection for dynamic risk-based policies.

## Before you begin

This guide is for administrators with knowledge of Microsoft Purview Information Protection and Data Loss Prevention (DLP). If you're new to these solutions, refer to these articles to learn more:

- [Learn about sensitivity labels](../sensitivity-labels)
- [Learn about data loss prevention](../dlp-learn-about-dlp)
- [Learn about insider risk management](../insider-risk-management)

## Licensing and subscriptions

Features in this guide start at **Microsoft 365 Business Premium** and expand to **E5 Compliance** for advanced capabilities. See the licensing notes in each step for details.

For information on licensing, see [Microsoft 365, Office 365, Enterprise Mobility + Security, and Windows 11 Subscriptions for Enterprises](https://aka.ms/M365EnterprisePlans).

## Deployment overview

The deployment model uses a progressive Good/Better/Best approach:

| Step | Level | Description | Outcome |
| --- | --- | --- | --- |
| [Step 1: Establish foundational data security](depmod-lightweight-dlp-step1) | Good | Create sensitivity labels, set defaults, deploy basic DLP policies, and enable auditing. | Foundational data security with minimal configuration. |
| [Step 2: Expand protection to endpoints](depmod-lightweight-dlp-step2) | Better | Create custom SITs, configure client-side auto-labeling, and deploy DLP for Teams, endpoints, and email. | Expanded protection with automated classification. |
| [Step 3: Continuous improvement](depmod-lightweight-dlp-step3) | Best | Encrypt files, extend service-side auto-labeling, and enable Adaptive Protection. | Continuous improvement of data security practices. |

Note

Review the suggested efforts and adjust the timelines based on your tenant size and organizational complexity.

## Microsoft Purview deployment blueprint
